import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { PropertyErrorType } from "~/types";

// Mock console methods
const consoleSpy = {
  error: vi.spyOn(console, "error").mockImplementation(() => {}),
  log: vi.spyOn(console, "log").mockImplementation(() => {}),
  warn: vi.spyOn(console, "warn").mockImplementation(() => {}),
};

// Mock setTimeout for testing retry delays
vi.useFakeTimers();

describe("useRealEstate - Retry Logic and Exponential Backoff", () => {
  let realEstate: any;
  let mockSupabaseClient: any;

  beforeEach(async () => {
    // Create fresh mocks for each test
    mockSupabaseClient = {
      from: vi.fn(),
      auth: {
        getSession: vi.fn().mockResolvedValue({
          data: { session: { user: { id: "test-user" } } },
        }),
      },
      rpc: vi.fn(),
    };

    // Override the global mock for this test
    global.useSupabaseClient = vi.fn(() => mockSupabaseClient);

    // Dynamically import the composable to ensure mocks are applied
    const { useRealEstate } = await import("~/composables/useRealEstate");
    realEstate = useRealEstate();

    vi.clearAllMocks();
    vi.clearAllTimers();
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.clearAllTimers();
  });

  describe("error classification for retry logic", () => {
    it("should correctly identify retryable errors", () => {
      const retryableErrors = [
        { name: "NetworkError" },
        { name: "TimeoutError" },
        { code: "08000" }, // Database connection error
        { code: "429" }, // Rate limit
      ];

      retryableErrors.forEach((error) => {
        const classified = realEstate.classifyError(error);
        const shouldRetry = realEstate.shouldRetry({ type: classified });
        expect(shouldRetry).toBe(true);
      });
    });

    it("should correctly identify non-retryable errors", () => {
      const nonRetryableErrors = [
        { code: "PGRST116" }, // Not found
        { code: "PGRST301" }, // Permission denied
        { code: "23505" }, // Validation error
      ];

      nonRetryableErrors.forEach((error) => {
        const classified = realEstate.classifyError(error);
        const shouldRetry = realEstate.shouldRetry({ type: classified });
        expect(shouldRetry).toBe(false);
      });
    });
  });

  describe("getProperty with retry logic", () => {
    it("should succeed on first attempt when operation succeeds", async () => {
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: { id: "prop-123", title: "Test Property" },
          error: null,
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      const result = await realEstate.getProperty("prop-123");

      expect(result).toEqual({ id: "prop-123", title: "Test Property" });
      expect(mockQuery.single).toHaveBeenCalledTimes(1);
    });

    it("should retry on network errors", async () => {
      let attemptCount = 0;
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          attemptCount++;
          if (attemptCount < 3) {
            return Promise.resolve({
              data: null,
              error: { name: "NetworkError", message: "Connection failed" },
            });
          }
          return Promise.resolve({
            data: { id: "prop-123", title: "Test Property" },
            error: null,
          });
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      const resultPromise = realEstate.getProperty("prop-123");

      // Fast-forward through the retry delays
      await vi.runAllTimersAsync();

      const result = await resultPromise;

      expect(result).toEqual({ id: "prop-123", title: "Test Property" });
      expect(attemptCount).toBe(3);
    });

    it("should not retry on non-retryable errors", async () => {
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { code: "PGRST116", message: "No rows returned" },
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      const result = await realEstate.getProperty("non-existent-prop");

      expect(result).toBeNull();
      expect(mockQuery.single).toHaveBeenCalledTimes(1); // No retries
    });

    it("should stop retrying after max attempts", async () => {
      let attemptCount = 0;
      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          attemptCount++;
          return Promise.resolve({
            data: null,
            error: {
              name: "NetworkError",
              message: "Persistent network error",
            },
          });
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      try {
        const resultPromise = realEstate.getProperty("failing-prop");
        await vi.runAllTimersAsync();
        await resultPromise;
      } catch (error) {
        expect(error.name).toBe("NetworkError");
      }

      expect(attemptCount).toBe(3); // Default max attempts
    });

    it("should use fallback query when primary query fails", async () => {
      let primaryQueryCalled = false;
      let fallbackQueryCalled = false;

      const mockPrimaryQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          primaryQueryCalled = true;
          return Promise.resolve({
            data: null,
            error: { code: "08000", message: "Connection error" },
          });
        }),
      };

      const mockFallbackQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          fallbackQueryCalled = true;
          return Promise.resolve({
            data: {
              id: "prop-123",
              title: "Fallback Property",
              user_id: "user-123",
            },
            error: null,
          });
        }),
      };

      const mockProfileQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: { id: "user-123", name: "Test User" },
          error: null,
        }),
      };

      mockSupabaseClient.from
        .mockReturnValueOnce(mockPrimaryQuery) // First call (primary query)
        .mockReturnValueOnce(mockFallbackQuery) // Second call (fallback query)
        .mockReturnValueOnce(mockProfileQuery); // Third call (profile query)

      const resultPromise = realEstate.getProperty("prop-123");
      await vi.runAllTimersAsync();
      const result = await resultPromise;

      expect(primaryQueryCalled).toBe(true);
      expect(fallbackQueryCalled).toBe(true);
      expect(result).toEqual({
        id: "prop-123",
        title: "Fallback Property",
        user_id: "user-123",
        profiles: { id: "user-123", name: "Test User" },
      });
    });
  });

  describe("getSimilarProperties with retry logic", () => {
    it("should retry similar properties RPC calls", async () => {
      let attemptCount = 0;
      mockSupabaseClient.rpc.mockImplementation(() => {
        attemptCount++;
        if (attemptCount < 2) {
          return Promise.resolve({
            data: null,
            error: { name: "NetworkError", message: "RPC network error" },
          });
        }
        return Promise.resolve({
          data: [{ id: "similar-1", title: "Similar Property" }],
          error: null,
        });
      });

      const resultPromise = realEstate.getSimilarProperties("prop-123", 5);
      await vi.runAllTimersAsync();
      const result = await resultPromise;

      expect(result).toEqual([{ id: "similar-1", title: "Similar Property" }]);
      expect(attemptCount).toBe(2);
    });

    it("should use fallback query when RPC fails completely", async () => {
      // Mock RPC to always fail
      mockSupabaseClient.rpc.mockResolvedValue({
        data: null,
        error: { message: "RPC function not found" },
      });

      // Mock fallback queries
      const mockPropertyQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: {
            property_type: "apartment",
            transaction_type: "sale",
            city: "Bratislava",
            price: 100000,
          },
          error: null,
        }),
      };

      const mockSimilarQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        neq: vi.fn().mockReturnThis(),
        limit: vi.fn().mockResolvedValue({
          data: [{ id: "fallback-1", title: "Fallback Similar Property" }],
          error: null,
        }),
      };

      mockSupabaseClient.from
        .mockReturnValueOnce(mockPropertyQuery) // First call for original property
        .mockReturnValueOnce(mockSimilarQuery); // Second call for similar properties

      const resultPromise = realEstate.getSimilarProperties("prop-123", 5);
      await vi.runAllTimersAsync();
      const result = await resultPromise;

      expect(result).toEqual([
        { id: "fallback-1", title: "Fallback Similar Property" },
      ]);
      expect(consoleSpy.log).toHaveBeenCalledWith(
        expect.stringContaining(
          "Similar properties RPC failed for prop-123, trying fallback query"
        )
      );
    });

    it("should return empty array when both RPC and fallback fail", async () => {
      // Mock RPC to fail
      mockSupabaseClient.rpc.mockResolvedValue({
        data: null,
        error: { message: "RPC function not found" },
      });

      // Mock fallback queries to also fail
      const mockPropertyQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockResolvedValue({
          data: null,
          error: { code: "PGRST116", message: "Property not found" },
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockPropertyQuery);

      const resultPromise = realEstate.getSimilarProperties(
        "non-existent-prop",
        5
      );
      await vi.runAllTimersAsync();
      const result = await resultPromise;

      expect(result).toEqual([]);
      expect(consoleSpy.warn).toHaveBeenCalledWith(
        expect.stringContaining("Fallback similar properties query also failed")
      );
    });
  });

  describe("retry delay calculations", () => {
    it("should use exponential backoff for retries", async () => {
      let attemptCount = 0;
      const delays: number[] = [];

      // Mock the sleep function to capture delays
      const originalSetTimeout = global.setTimeout;
      global.setTimeout = vi.fn((callback, delay) => {
        delays.push(delay);
        return originalSetTimeout(callback, 0); // Execute immediately for testing
      });

      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          attemptCount++;
          if (attemptCount < 3) {
            return Promise.resolve({
              data: null,
              error: { name: "NetworkError", message: "Network error" },
            });
          }
          return Promise.resolve({
            data: { id: "prop-123", title: "Success" },
            error: null,
          });
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      await realEstate.getProperty("prop-123");

      // Verify that delays increase (exponential backoff)
      expect(delays.length).toBeGreaterThan(0);
      if (delays.length > 1) {
        expect(delays[1]).toBeGreaterThan(delays[0]);
      }

      // Restore original setTimeout
      global.setTimeout = originalSetTimeout;
    });

    it("should use longer delays for rate limit errors", async () => {
      let attemptCount = 0;
      const delays: number[] = [];

      const originalSetTimeout = global.setTimeout;
      global.setTimeout = vi.fn((callback, delay) => {
        delays.push(delay);
        return originalSetTimeout(callback, 0);
      });

      const mockQuery = {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        single: vi.fn().mockImplementation(() => {
          attemptCount++;
          if (attemptCount < 2) {
            return Promise.resolve({
              data: null,
              error: { code: "429", message: "Too many requests" },
            });
          }
          return Promise.resolve({
            data: { id: "prop-rate-limit", title: "Rate Limited Property" },
            error: null,
          });
        }),
      };

      mockSupabaseClient.from.mockReturnValue(mockQuery);

      await realEstate.getProperty("prop-rate-limit");

      // Rate limit errors should have delays of at least 5000ms
      expect(delays.some((delay) => delay >= 5000)).toBe(true);

      global.setTimeout = originalSetTimeout;
    });
  });
});

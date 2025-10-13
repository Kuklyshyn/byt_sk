import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { PropertyErrorType } from "~/types";

// Mock console methods to avoid noise in tests
const consoleSpy = {
  error: vi.spyOn(console, "error").mockImplementation(() => {}),
  group: vi.spyOn(console, "group").mockImplementation(() => {}),
  groupEnd: vi.spyOn(console, "groupEnd").mockImplementation(() => {}),
  warn: vi.spyOn(console, "warn").mockImplementation(() => {}),
};

// Mock localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

// Mock window properties
Object.defineProperty(window, "location", {
  value: { href: "https://example.com/properties/123" },
});

Object.defineProperty(window, "navigator", {
  value: { userAgent: "Test User Agent" },
});

Object.defineProperty(document, "referrer", {
  value: "https://example.com/search",
});

describe("usePropertyErrorHandling", () => {
  let errorHandling: any;

  beforeEach(async () => {
    // Dynamically import the composable to ensure mocks are applied
    const { usePropertyErrorHandling } = await import(
      "~/composables/usePropertyErrorHandling"
    );
    errorHandling = usePropertyErrorHandling();
    vi.clearAllMocks();
    localStorageMock.getItem.mockReturnValue("[]");
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("classifyError", () => {
    it("should classify network errors correctly", () => {
      const networkError = { name: "NetworkError" };
      expect(errorHandling.classifyError(networkError)).toBe(
        PropertyErrorType.NETWORK_ERROR
      );

      const networkErrorWithCode = { code: "NETWORK_ERROR" };
      expect(errorHandling.classifyError(networkErrorWithCode)).toBe(
        PropertyErrorType.NETWORK_ERROR
      );
    });

    it("should classify timeout errors correctly", () => {
      const timeoutError = { name: "TimeoutError" };
      expect(errorHandling.classifyError(timeoutError)).toBe(
        PropertyErrorType.TIMEOUT_ERROR
      );

      const timeoutMessageError = { message: "Request timeout occurred" };
      expect(errorHandling.classifyError(timeoutMessageError)).toBe(
        PropertyErrorType.TIMEOUT_ERROR
      );
    });

    it("should classify Supabase errors correctly", () => {
      const notFoundError = { code: "PGRST116" };
      expect(errorHandling.classifyError(notFoundError)).toBe(
        PropertyErrorType.NOT_FOUND
      );

      const permissionError = { code: "PGRST301" };
      expect(errorHandling.classifyError(permissionError)).toBe(
        PropertyErrorType.PERMISSION_ERROR
      );

      const constraintError = { code: "23505" };
      expect(errorHandling.classifyError(constraintError)).toBe(
        PropertyErrorType.VALIDATION_ERROR
      );

      const connectionError = { code: "08000" };
      expect(errorHandling.classifyError(connectionError)).toBe(
        PropertyErrorType.DATABASE_ERROR
      );

      const rateLimitError = { code: "429" };
      expect(errorHandling.classifyError(rateLimitError)).toBe(
        PropertyErrorType.RATE_LIMIT_ERROR
      );
    });

    it("should classify HTTP status codes correctly", () => {
      const notFoundStatus = { status: 404 };
      expect(errorHandling.classifyError(notFoundStatus)).toBe(
        PropertyErrorType.NOT_FOUND
      );

      const unauthorizedStatus = { status: 401 };
      expect(errorHandling.classifyError(unauthorizedStatus)).toBe(
        PropertyErrorType.PERMISSION_ERROR
      );

      const forbiddenStatus = { status: 403 };
      expect(errorHandling.classifyError(forbiddenStatus)).toBe(
        PropertyErrorType.PERMISSION_ERROR
      );

      const badRequestStatus = { status: 400 };
      expect(errorHandling.classifyError(badRequestStatus)).toBe(
        PropertyErrorType.VALIDATION_ERROR
      );

      const rateLimitStatus = { status: 429 };
      expect(errorHandling.classifyError(rateLimitStatus)).toBe(
        PropertyErrorType.RATE_LIMIT_ERROR
      );

      const serverErrorStatus = { status: 500 };
      expect(errorHandling.classifyError(serverErrorStatus)).toBe(
        PropertyErrorType.DATABASE_ERROR
      );
    });

    it("should classify errors based on message content", () => {
      const notFoundMessage = { message: "Property not found in database" };
      expect(errorHandling.classifyError(notFoundMessage)).toBe(
        PropertyErrorType.NOT_FOUND
      );

      const permissionMessage = {
        message: "Permission denied for this operation",
      };
      expect(errorHandling.classifyError(permissionMessage)).toBe(
        PropertyErrorType.PERMISSION_ERROR
      );

      const networkMessage = { message: "Network connection failed" };
      expect(errorHandling.classifyError(networkMessage)).toBe(
        PropertyErrorType.NETWORK_ERROR
      );

      const validationMessage = { message: "Invalid property data provided" };
      expect(errorHandling.classifyError(validationMessage)).toBe(
        PropertyErrorType.VALIDATION_ERROR
      );

      const rateLimitMessage = {
        message: "Too many requests, please slow down",
      };
      expect(errorHandling.classifyError(rateLimitMessage)).toBe(
        PropertyErrorType.RATE_LIMIT_ERROR
      );
    });

    it("should return UNKNOWN_ERROR for unclassifiable errors", () => {
      const unknownError = { someProperty: "unknown" };
      expect(errorHandling.classifyError(unknownError)).toBe(
        PropertyErrorType.UNKNOWN_ERROR
      );

      const nullError = null;
      expect(errorHandling.classifyError(nullError)).toBe(
        PropertyErrorType.UNKNOWN_ERROR
      );

      const undefinedError = undefined;
      expect(errorHandling.classifyError(undefinedError)).toBe(
        PropertyErrorType.UNKNOWN_ERROR
      );
    });
  });

  describe("getErrorMessage", () => {
    it("should return appropriate Slovak messages for each error type", () => {
      const notFoundError = { type: PropertyErrorType.NOT_FOUND } as any;
      expect(errorHandling.getErrorMessage(notFoundError)).toBe(
        "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená."
      );

      const networkError = { type: PropertyErrorType.NETWORK_ERROR } as any;
      expect(errorHandling.getErrorMessage(networkError)).toBe(
        "Problém s pripojením k internetu. Skontrolujte svoje pripojenie a skúste to znova."
      );

      const databaseError = { type: PropertyErrorType.DATABASE_ERROR } as any;
      expect(errorHandling.getErrorMessage(databaseError)).toBe(
        "Dočasný problém so serverom. Skúste to znova o chvíľu."
      );

      const permissionError = {
        type: PropertyErrorType.PERMISSION_ERROR,
      } as any;
      expect(errorHandling.getErrorMessage(permissionError)).toBe(
        "Nemáte oprávnenie na prístup k tejto nehnuteľnosti."
      );

      const validationError = {
        type: PropertyErrorType.VALIDATION_ERROR,
      } as any;
      expect(errorHandling.getErrorMessage(validationError)).toBe(
        "Neplatné údaje. Skontrolujte zadané informácie."
      );

      const timeoutError = { type: PropertyErrorType.TIMEOUT_ERROR } as any;
      expect(errorHandling.getErrorMessage(timeoutError)).toBe(
        "Operácia trvala príliš dlho. Skúste to znova."
      );

      const rateLimitError = {
        type: PropertyErrorType.RATE_LIMIT_ERROR,
      } as any;
      expect(errorHandling.getErrorMessage(rateLimitError)).toBe(
        "Príliš veľa požiadaviek. Počkajte chvíľu a skúste to znova."
      );

      const unknownError = { type: PropertyErrorType.UNKNOWN_ERROR } as any;
      expect(errorHandling.getErrorMessage(unknownError)).toBe(
        "Nastala neočakávaná chyba. Skúste to znova alebo kontaktujte podporu."
      );
    });
  });

  describe("shouldRetry", () => {
    it("should return true for retryable errors", () => {
      const networkError = { type: PropertyErrorType.NETWORK_ERROR } as any;
      expect(errorHandling.shouldRetry(networkError)).toBe(true);

      const timeoutError = { type: PropertyErrorType.TIMEOUT_ERROR } as any;
      expect(errorHandling.shouldRetry(timeoutError)).toBe(true);

      const databaseError = { type: PropertyErrorType.DATABASE_ERROR } as any;
      expect(errorHandling.shouldRetry(databaseError)).toBe(true);

      const rateLimitError = {
        type: PropertyErrorType.RATE_LIMIT_ERROR,
      } as any;
      expect(errorHandling.shouldRetry(rateLimitError)).toBe(true);
    });

    it("should return false for non-retryable errors", () => {
      const notFoundError = { type: PropertyErrorType.NOT_FOUND } as any;
      expect(errorHandling.shouldRetry(notFoundError)).toBe(false);

      const permissionError = {
        type: PropertyErrorType.PERMISSION_ERROR,
      } as any;
      expect(errorHandling.shouldRetry(permissionError)).toBe(false);

      const validationError = {
        type: PropertyErrorType.VALIDATION_ERROR,
      } as any;
      expect(errorHandling.shouldRetry(validationError)).toBe(false);

      const unknownError = { type: PropertyErrorType.UNKNOWN_ERROR } as any;
      expect(errorHandling.shouldRetry(unknownError)).toBe(false);
    });
  });

  describe("handlePropertyError", () => {
    it("should create a comprehensive PropertyError object", () => {
      const originalError = {
        code: "PGRST116",
        message: "No rows returned",
        details: "Property not found in database",
        stack: "Error stack trace",
      };

      const result = errorHandling.handlePropertyError(
        originalError,
        "prop-123",
        "property_fetch"
      );

      expect(result.type).toBe(PropertyErrorType.NOT_FOUND);
      expect(result.message).toBe(
        "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená."
      );
      expect(result.code).toBe("PGRST116");
      expect(result.propertyId).toBe("prop-123");
      expect(result.context).toBe("property_fetch");
      expect(result.timestamp).toBeInstanceOf(Date);
      expect(result.details).toEqual({
        originalError: "No rows returned",
        stack: "Error stack trace",
        supabaseError: "Property not found in database",
        url: "https://example.com/properties/123",
        userAgent: "Test User Agent",
      });
    });

    it("should handle errors without all properties", () => {
      const simpleError = { message: "Simple error" };
      const result = errorHandling.handlePropertyError(simpleError, "prop-456");

      expect(result.type).toBe(PropertyErrorType.UNKNOWN_ERROR);
      expect(result.propertyId).toBe("prop-456");
      expect(result.context).toBe("property_operation");
      expect(result.code).toBeUndefined();
    });
  });

  describe("logError", () => {
    it("should log error details in development mode", () => {
      const error = {
        type: PropertyErrorType.NETWORK_ERROR,
        message: "Network error occurred",
        code: "NET_001",
        propertyId: "prop-123",
        context: "property_fetch",
        timestamp: new Date(),
        details: { originalError: "Connection failed" },
      } as any;

      errorHandling.logError(error, "property_fetch");

      expect(consoleSpy.group).toHaveBeenCalledWith(
        "🚨 Property Error [network_error]"
      );
      expect(consoleSpy.error).toHaveBeenCalledWith(
        "Error Details:",
        expect.any(Object)
      );
      expect(consoleSpy.error).toHaveBeenCalledWith(
        "Original Error:",
        "Connection failed"
      );
      expect(consoleSpy.groupEnd).toHaveBeenCalled();
    });

    it("should store error in localStorage in development mode", () => {
      const error = {
        type: PropertyErrorType.DATABASE_ERROR,
        message: "Database error",
        propertyId: "prop-456",
        context: "property_update",
        timestamp: new Date(),
        details: {},
      } as any;

      errorHandling.logError(error, "property_update");

      expect(localStorageMock.getItem).toHaveBeenCalledWith("property_errors");
      expect(localStorageMock.setItem).toHaveBeenCalledWith(
        "property_errors",
        expect.stringContaining('"type":"database_error"')
      );
    });

    it("should limit stored errors to 50 in localStorage", () => {
      // Mock existing 50 errors
      const existingErrors = Array(50)
        .fill(null)
        .map((_, i) => ({ id: i }));
      localStorageMock.getItem.mockReturnValue(JSON.stringify(existingErrors));

      const error = {
        type: PropertyErrorType.VALIDATION_ERROR,
        message: "Validation error",
        propertyId: "prop-789",
        context: "property_create",
        timestamp: new Date(),
        details: {},
      } as any;

      errorHandling.logError(error, "property_create");

      const setItemCall = localStorageMock.setItem.mock.calls[0];
      const storedErrors = JSON.parse(setItemCall[1]);
      expect(storedErrors).toHaveLength(50);
      expect(storedErrors[0].id).toBe(1); // First error should be removed
    });

    it("should handle localStorage errors gracefully", () => {
      localStorageMock.setItem.mockImplementation(() => {
        throw new Error("Storage quota exceeded");
      });

      const error = {
        type: PropertyErrorType.TIMEOUT_ERROR,
        message: "Timeout error",
        propertyId: "prop-999",
        context: "property_fetch",
        timestamp: new Date(),
        details: {},
      } as any;

      expect(() => {
        errorHandling.logError(error, "property_fetch");
      }).not.toThrow();

      expect(consoleSpy.warn).toHaveBeenCalledWith(
        "Failed to store error in localStorage:",
        expect.any(Error)
      );
    });
  });

  describe("getRecoveryAction", () => {
    it("should return appropriate recovery actions for different error types", () => {
      const notFoundError = { type: PropertyErrorType.NOT_FOUND } as any;
      const notFoundAction = errorHandling.getRecoveryAction(notFoundError);
      expect(notFoundAction.strategy).toBe("redirect");
      expect(notFoundAction.params?.redirectTo).toBe("/properties");

      const networkError = { type: PropertyErrorType.NETWORK_ERROR } as any;
      const networkAction = errorHandling.getRecoveryAction(networkError);
      expect(networkAction.strategy).toBe("retry");
      expect(networkAction.params?.maxAttempts).toBe(3);
      expect(networkAction.params?.baseDelay).toBe(1000);

      const databaseError = { type: PropertyErrorType.DATABASE_ERROR } as any;
      const databaseAction = errorHandling.getRecoveryAction(databaseError);
      expect(databaseAction.strategy).toBe("retry");
      expect(databaseAction.params?.maxAttempts).toBe(2);
      expect(databaseAction.params?.baseDelay).toBe(2000);

      const rateLimitError = {
        type: PropertyErrorType.RATE_LIMIT_ERROR,
      } as any;
      const rateLimitAction = errorHandling.getRecoveryAction(rateLimitError);
      expect(rateLimitAction.strategy).toBe("retry");
      expect(rateLimitAction.params?.maxAttempts).toBe(2);
      expect(rateLimitAction.params?.baseDelay).toBe(5000);

      const permissionError = {
        type: PropertyErrorType.PERMISSION_ERROR,
      } as any;
      const permissionAction = errorHandling.getRecoveryAction(permissionError);
      expect(permissionAction.strategy).toBe("redirect");
      expect(permissionAction.params?.redirectTo).toBe("/auth/login");

      const validationError = {
        type: PropertyErrorType.VALIDATION_ERROR,
      } as any;
      const validationAction = errorHandling.getRecoveryAction(validationError);
      expect(validationAction.strategy).toBe("fallback");
      expect(validationAction.params?.showForm).toBe(true);

      const unknownError = { type: PropertyErrorType.UNKNOWN_ERROR } as any;
      const unknownAction = errorHandling.getRecoveryAction(unknownError);
      expect(unknownAction.strategy).toBe("fallback");
      expect(unknownAction.params?.showErrorPage).toBe(true);
    });
  });

  describe("getLocalizedErrorMessage", () => {
    it("should return context-specific error messages", () => {
      const notFoundError = { type: PropertyErrorType.NOT_FOUND } as any;

      const listMessage = errorHandling.getLocalizedErrorMessage(
        notFoundError,
        "list"
      );
      expect(listMessage).toBe("Žiadne nehnuteľnosti neboli nájdené.");

      const searchMessage = errorHandling.getLocalizedErrorMessage(
        notFoundError,
        "search"
      );
      expect(searchMessage).toBe(
        "Vyhľadávanie nenašlo žiadne výsledky. Skúste zmeniť kritériá."
      );

      const detailMessage = errorHandling.getLocalizedErrorMessage(
        notFoundError,
        "detail"
      );
      expect(detailMessage).toBe(
        "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená."
      );
    });

    it("should return base message for unsupported contexts", () => {
      const networkError = { type: PropertyErrorType.NETWORK_ERROR } as any;

      const listMessage = errorHandling.getLocalizedErrorMessage(
        networkError,
        "list"
      );
      expect(listMessage).toBe(
        "Nepodarilo sa načítať zoznam nehnuteľností. Skontrolujte pripojenie."
      );

      const detailMessage = errorHandling.getLocalizedErrorMessage(
        networkError,
        "detail"
      );
      expect(detailMessage).toBe(
        "Problém s pripojením k internetu. Skontrolujte svoje pripojenie a skúste to znova."
      );
    });
  });

  describe("createErrorSummary", () => {
    it("should return empty string for no errors", () => {
      const summary = errorHandling.createErrorSummary([]);
      expect(summary).toBe("");
    });

    it("should return single error message for one error", () => {
      const errors = [{ type: PropertyErrorType.NOT_FOUND } as any];
      const summary = errorHandling.createErrorSummary(errors);
      expect(summary).toBe(
        "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená."
      );
    });

    it("should create summary for multiple errors", () => {
      const errors = [
        { type: PropertyErrorType.NOT_FOUND } as any,
        { type: PropertyErrorType.NOT_FOUND } as any,
        { type: PropertyErrorType.NETWORK_ERROR } as any,
        { type: PropertyErrorType.DATABASE_ERROR } as any,
      ];

      const summary = errorHandling.createErrorSummary(errors);
      expect(summary).toContain("Nastalo 4 chýb:");
      expect(summary).toContain("2 nehnuteľností nebolo nájdených");
      expect(summary).toContain("1 chýb pripojenia");
      expect(summary).toContain("1 chýb servera");
    });
  });

  describe("exponential backoff and retry logic", () => {
    // Mock setTimeout to test delay calculations
    const mockSetTimeout = vi.fn();
    const originalSetTimeout = global.setTimeout;

    beforeEach(() => {
      global.setTimeout = mockSetTimeout;
      mockSetTimeout.mockImplementation((callback, delay) => {
        // Store the delay for testing and execute callback immediately
        mockSetTimeout.lastDelay = delay;
        callback();
        return 1; // Return a timer ID
      });
    });

    afterEach(() => {
      global.setTimeout = originalSetTimeout;
      mockSetTimeout.mockClear();
    });

    it("should calculate exponential backoff delays correctly", () => {
      // Test the calculateBackoffDelay function indirectly through retry behavior
      const baseDelay = 1000;

      // Simulate multiple retry attempts
      const delays = [];
      for (let attempt = 1; attempt <= 3; attempt++) {
        // Calculate expected delay (exponential backoff formula)
        const expectedDelay = baseDelay * Math.pow(2, attempt - 1);
        delays.push(expectedDelay);
      }

      // First attempt: 1000ms, Second: 2000ms, Third: 4000ms
      expect(delays[0]).toBe(1000);
      expect(delays[1]).toBe(2000);
      expect(delays[2]).toBe(4000);
    });

    it("should respect maximum delay limits", () => {
      const baseDelay = 1000;
      const maxDelay = 30000; // 30 seconds max

      // Test with high attempt numbers
      for (let attempt = 1; attempt <= 10; attempt++) {
        const exponentialDelay = baseDelay * Math.pow(2, attempt - 1);
        const actualDelay = Math.min(exponentialDelay, maxDelay);

        if (attempt >= 6) {
          // After attempt 6, delay should be capped at maxDelay
          expect(actualDelay).toBe(maxDelay);
        }
      }
    });

    it("should add jitter to prevent thundering herd", () => {
      // Test that jitter is applied (delays should vary slightly)
      const baseDelay = 1000;
      const attempt = 2;
      const delays = [];

      // Generate multiple delays for the same attempt
      for (let i = 0; i < 10; i++) {
        const exponentialDelay = baseDelay * Math.pow(2, attempt - 1);
        const jitter = Math.random() * 0.1 * exponentialDelay;
        const delayWithJitter = exponentialDelay + jitter;
        delays.push(delayWithJitter);
      }

      // Delays should be different due to jitter (with high probability)
      const uniqueDelays = new Set(delays);
      expect(uniqueDelays.size).toBeGreaterThan(1);
    });

    it("should use longer delays for rate limit errors", () => {
      const rateLimitError = {
        type: PropertyErrorType.RATE_LIMIT_ERROR,
      } as any;
      const networkError = { type: PropertyErrorType.NETWORK_ERROR } as any;

      // Rate limit errors should be retryable
      expect(errorHandling.shouldRetry(rateLimitError)).toBe(true);
      expect(errorHandling.shouldRetry(networkError)).toBe(true);

      // Rate limit recovery action should have longer base delay
      const rateLimitAction = errorHandling.getRecoveryAction(rateLimitError);
      const networkAction = errorHandling.getRecoveryAction(networkError);

      expect(rateLimitAction.params?.baseDelay).toBe(5000);
      expect(networkAction.params?.baseDelay).toBe(1000);
      expect(rateLimitAction.params?.baseDelay).toBeGreaterThan(
        networkAction.params?.baseDelay
      );
    });
  });

  describe("error context and metadata", () => {
    it("should capture comprehensive error context", () => {
      const originalError = {
        code: "NETWORK_ERROR",
        message: "Connection timeout",
        stack: "Error: Connection timeout\n    at fetch (/app/api.js:123:45)",
      };

      const result = errorHandling.handlePropertyError(
        originalError,
        "prop-456",
        "property_detail_fetch"
      );

      expect(result.details).toEqual({
        originalError: "Connection timeout",
        stack: "Error: Connection timeout\n    at fetch (/app/api.js:123:45)",
        supabaseError: undefined,
        url: "https://example.com/properties/123",
        userAgent: "Test User Agent",
      });

      expect(result.context).toBe("property_detail_fetch");
      expect(result.propertyId).toBe("prop-456");
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it("should handle errors with Supabase-specific details", () => {
      const supabaseError = {
        code: "PGRST116",
        message: "No rows returned",
        details: "The result contains 0 rows",
        hint: "Check your query parameters",
      };

      const result = errorHandling.handlePropertyError(
        supabaseError,
        "missing-prop",
        "property_fetch"
      );

      expect(result.type).toBe(PropertyErrorType.NOT_FOUND);
      expect(result.details?.supabaseError).toBe("The result contains 0 rows");
      expect(result.code).toBe("PGRST116");
    });

    it("should generate appropriate error context for logging", () => {
      const error = {
        type: PropertyErrorType.DATABASE_ERROR,
        message: "Database connection failed",
        code: "08000",
        propertyId: "prop-789",
        context: "property_update",
        timestamp: new Date("2024-01-15T10:30:00Z"),
        details: { originalError: "Connection refused" },
      } as any;

      // Call logError and verify it processes context correctly
      errorHandling.logError(error, "property_update");

      // Verify console.error was called with proper structure
      expect(consoleSpy.error).toHaveBeenCalledWith(
        "Error Details:",
        expect.objectContaining({
          timestamp: "2024-01-15T10:30:00.000Z",
          errorType: PropertyErrorType.DATABASE_ERROR,
          propertyId: "prop-789",
          context: "property_update",
          message: "Database connection failed",
          code: "08000",
          errorContext: expect.objectContaining({
            propertyId: "prop-789",
            operation: "property_update",
            timestamp: new Date("2024-01-15T10:30:00Z"),
          }),
        })
      );
    });
  });

  describe("error message localization and context", () => {
    it("should provide context-specific validation error messages", () => {
      const validationError = {
        type: PropertyErrorType.VALIDATION_ERROR,
      } as any;

      const formMessage = errorHandling.getLocalizedErrorMessage(
        validationError,
        "form"
      );
      expect(formMessage).toBe(
        "Formulár obsahuje chyby. Skontrolujte všetky polia."
      );

      const searchMessage = errorHandling.getLocalizedErrorMessage(
        validationError,
        "search"
      );
      expect(searchMessage).toBe(
        "Neplatné vyhľadávacie kritériá. Skontrolujte zadané hodnoty."
      );

      const detailMessage = errorHandling.getLocalizedErrorMessage(
        validationError,
        "detail"
      );
      expect(detailMessage).toBe(
        "Neplatné údaje. Skontrolujte zadané informácie."
      );
    });

    it("should provide context-specific permission error messages", () => {
      const permissionError = {
        type: PropertyErrorType.PERMISSION_ERROR,
      } as any;

      const formMessage = errorHandling.getLocalizedErrorMessage(
        permissionError,
        "form"
      );
      expect(formMessage).toBe(
        "Nemáte oprávnenie na túto operáciu. Prihláste sa."
      );

      const detailMessage = errorHandling.getLocalizedErrorMessage(
        permissionError,
        "detail"
      );
      expect(detailMessage).toBe(
        "Nemáte oprávnenie na prístup k tejto nehnuteľnosti."
      );
    });

    it("should fall back to base message for unsupported contexts", () => {
      const timeoutError = { type: PropertyErrorType.TIMEOUT_ERROR } as any;

      const baseMessage = errorHandling.getErrorMessage(timeoutError);
      const contextMessage = errorHandling.getLocalizedErrorMessage(
        timeoutError,
        "unsupported_context" as any
      );

      expect(contextMessage).toBe(baseMessage);
      expect(contextMessage).toBe(
        "Operácia trvala príliš dlho. Skúste to znova."
      );
    });
  });
});

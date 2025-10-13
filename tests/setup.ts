import { vi } from "vitest";

// Global mocks for Nuxt composables
global.useSupabaseUser = vi.fn(() => ({
  value: { id: "test-user-123" },
}));

global.useSupabaseClient = vi.fn(() => ({
  from: vi.fn(),
  auth: {
    getSession: vi.fn(),
  },
  rpc: vi.fn(),
}));

// Mock process.env
Object.defineProperty(process, "env", {
  value: {
    NODE_ENV: "development",
  },
});

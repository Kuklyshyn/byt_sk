// Property Error Handling Composable
// Provides centralized error classification, logging, and message generation for property operations

// PropertyErrorType is an enum used as a runtime value, so it must not be a type-only import
import { PropertyErrorType } from "~/types";
import type {
  PropertyError,
  ErrorContext,
  ErrorRecoveryAction,
  ErrorRecoveryStrategy,
  UsePropertyErrorHandling,
  NetworkErrorCode,
  DatabaseErrorCode,
  ValidationErrorCode,
} from "~/types";

export const usePropertyErrorHandling = (): UsePropertyErrorHandling => {
  const user = useSupabaseUser();

  /**
   * Classify error based on error object properties and patterns
   */
  const classifyError = (error: any): PropertyErrorType => {
    if (!error) return PropertyErrorType.UNKNOWN_ERROR;

    // Network errors
    if (error.name === "NetworkError" || error.code === "NETWORK_ERROR") {
      return PropertyErrorType.NETWORK_ERROR;
    }

    // Timeout errors
    if (error.name === "TimeoutError" || error.message?.includes("timeout")) {
      return PropertyErrorType.TIMEOUT_ERROR;
    }

    // Supabase specific errors
    if (error.code) {
      switch (error.code) {
        case "PGRST116": // Not found
          return PropertyErrorType.NOT_FOUND;
        case "PGRST301": // Permission denied
          return PropertyErrorType.PERMISSION_ERROR;
        case "23505": // Unique constraint violation
        case "23503": // Foreign key constraint violation
        case "23502": // Not null constraint violation
          return PropertyErrorType.VALIDATION_ERROR;
        case "08000": // Connection exception
        case "08003": // Connection does not exist
        case "08006": // Connection failure
          return PropertyErrorType.DATABASE_ERROR;
        case "429": // Rate limit
          return PropertyErrorType.RATE_LIMIT_ERROR;
        default:
          return PropertyErrorType.DATABASE_ERROR;
      }
    }

    // HTTP status codes
    if (error.status) {
      switch (error.status) {
        case 404:
          return PropertyErrorType.NOT_FOUND;
        case 401:
        case 403:
          return PropertyErrorType.PERMISSION_ERROR;
        case 400:
        case 422:
          return PropertyErrorType.VALIDATION_ERROR;
        case 429:
          return PropertyErrorType.RATE_LIMIT_ERROR;
        case 500:
        case 502:
        case 503:
        case 504:
          return PropertyErrorType.DATABASE_ERROR;
        default:
          if (error.status >= 500) return PropertyErrorType.DATABASE_ERROR;
          if (error.status >= 400) return PropertyErrorType.VALIDATION_ERROR;
          return PropertyErrorType.UNKNOWN_ERROR;
      }
    }

    // Message-based classification
    const message = error.message?.toLowerCase() || "";
    if (message.includes("not found") || message.includes("no rows")) {
      return PropertyErrorType.NOT_FOUND;
    }
    if (message.includes("permission") || message.includes("unauthorized")) {
      return PropertyErrorType.PERMISSION_ERROR;
    }
    if (message.includes("network") || message.includes("connection")) {
      return PropertyErrorType.NETWORK_ERROR;
    }
    if (message.includes("validation") || message.includes("invalid")) {
      return PropertyErrorType.VALIDATION_ERROR;
    }
    if (
      message.includes("rate limit") ||
      message.includes("too many requests")
    ) {
      return PropertyErrorType.RATE_LIMIT_ERROR;
    }

    return PropertyErrorType.UNKNOWN_ERROR;
  };

  /**
   * Generate user-friendly error messages in Slovak
   */
  const getErrorMessage = (error: PropertyError): string => {
    switch (error.type) {
      case PropertyErrorType.NOT_FOUND:
        return "Nehnuteľnosť nebola nájdená. Možno už nie je dostupná alebo bola odstránená.";
      case PropertyErrorType.NETWORK_ERROR:
        return "Problém s pripojením k internetu. Skontrolujte svoje pripojenie a skúste to znova.";
      case PropertyErrorType.DATABASE_ERROR:
        return "Dočasný problém so serverom. Skúste to znova o chvíľu.";
      case PropertyErrorType.PERMISSION_ERROR:
        return "Nemáte oprávnenie na prístup k tejto nehnuteľnosti.";
      case PropertyErrorType.VALIDATION_ERROR:
        return "Neplatné údaje. Skontrolujte zadané informácie.";
      case PropertyErrorType.TIMEOUT_ERROR:
        return "Operácia trvala príliš dlho. Skúste to znova.";
      case PropertyErrorType.RATE_LIMIT_ERROR:
        return "Príliš veľa požiadaviek. Počkajte chvíľu a skúste to znova.";
      case PropertyErrorType.UNKNOWN_ERROR:
      default:
        return "Nastala neočakávaná chyba. Skúste to znova alebo kontaktujte podporu.";
    }
  };

  /**
   * Handle and process property errors with comprehensive context
   */
  const handlePropertyError = (
    error: any,
    propertyId: string,
    context: string = "property_operation"
  ): PropertyError => {
    const errorType = classifyError(error);
    const timestamp = new Date();

    const propertyError: PropertyError = {
      type: errorType,
      message: getErrorMessage({ type: errorType } as PropertyError),
      code: error.code || error.status?.toString(),
      details: {
        originalError: error.message,
        stack: error.stack,
        supabaseError: error.details || error.hint,
        url: typeof window !== "undefined" ? window.location.href : undefined,
        userAgent:
          typeof window !== "undefined"
            ? window.navigator.userAgent
            : undefined,
      },
      timestamp,
      propertyId,
      context,
    };

    // Log the error with context
    logError(propertyError, context);

    return propertyError;
  };

  /**
   * Enhanced error logging with proper context information
   */
  const logError = (error: PropertyError, context: string): void => {
    const errorContext: ErrorContext = {
      propertyId: error.propertyId,
      userId: user.value?.id,
      userAgent:
        typeof window !== "undefined" ? window.navigator.userAgent : undefined,
      referrer: typeof window !== "undefined" ? document.referrer : undefined,
      timestamp: error.timestamp,
      operation: context,
      additionalData: {
        errorType: error.type,
        errorCode: error.code,
        originalMessage: error.details?.originalError,
      },
    };

    const logData = {
      timestamp: error.timestamp.toISOString(),
      errorType: error.type,
      propertyId: error.propertyId,
      context,
      message: error.message,
      code: error.code,
      details: error.details,
      errorContext,
    };

    // Console logging for development
    if (process.env.NODE_ENV === "development") {
      console.group(`🚨 Property Error [${error.type}]`);
      console.error("Error Details:", logData);
      console.error("Original Error:", error.details?.originalError);
      if (error.details?.stack) {
        console.error("Stack Trace:", error.details.stack);
      }
      console.groupEnd();
    }

    // Production logging - send to external service
    if (process.env.NODE_ENV === "production") {
      // TODO: Integrate with external logging service (Sentry, LogRocket, etc.)
      // Example implementation:
      // logToExternalService(logData);

      // For now, use a simple console.error in production as well
      console.error("Property Error:", {
        type: error.type,
        propertyId: error.propertyId,
        context,
        timestamp: error.timestamp.toISOString(),
      });
    }

    // Store error in local storage for debugging (development only)
    if (
      process.env.NODE_ENV === "development" &&
      typeof window !== "undefined"
    ) {
      try {
        const existingErrors = JSON.parse(
          localStorage.getItem("property_errors") || "[]"
        );
        existingErrors.push(logData);

        // Keep only last 50 errors to prevent storage overflow
        if (existingErrors.length > 50) {
          existingErrors.splice(0, existingErrors.length - 50);
        }

        localStorage.setItem("property_errors", JSON.stringify(existingErrors));
      } catch (storageError) {
        console.warn("Failed to store error in localStorage:", storageError);
      }
    }
  };

  /**
   * Determine if an error should be retried
   */
  const shouldRetry = (error: PropertyError): boolean => {
    switch (error.type) {
      case PropertyErrorType.NETWORK_ERROR:
      case PropertyErrorType.TIMEOUT_ERROR:
      case PropertyErrorType.DATABASE_ERROR:
        return true;
      case PropertyErrorType.RATE_LIMIT_ERROR:
        return true; // With exponential backoff
      case PropertyErrorType.NOT_FOUND:
      case PropertyErrorType.PERMISSION_ERROR:
      case PropertyErrorType.VALIDATION_ERROR:
        return false;
      case PropertyErrorType.UNKNOWN_ERROR:
      default:
        return false; // Conservative approach for unknown errors
    }
  };

  /**
   * Get appropriate recovery action for different error types
   */
  const getRecoveryAction = (error: PropertyError): ErrorRecoveryAction => {
    switch (error.type) {
      case PropertyErrorType.NOT_FOUND:
        return {
          strategy: "redirect",
          params: { redirectTo: "/properties" },
          message: "Presmerovanie na zoznam nehnuteľností...",
        };

      case PropertyErrorType.NETWORK_ERROR:
      case PropertyErrorType.TIMEOUT_ERROR:
        return {
          strategy: "retry",
          params: { maxAttempts: 3, baseDelay: 1000 },
          message: "Opakujem požiadavku...",
        };

      case PropertyErrorType.DATABASE_ERROR:
        return {
          strategy: "retry",
          params: { maxAttempts: 2, baseDelay: 2000 },
          message: "Opakujem požiadavku...",
        };

      case PropertyErrorType.RATE_LIMIT_ERROR:
        return {
          strategy: "retry",
          params: { maxAttempts: 2, baseDelay: 5000 },
          message: "Čakám a opakujem požiadavku...",
        };

      case PropertyErrorType.PERMISSION_ERROR:
        return {
          strategy: "redirect",
          params: { redirectTo: "/auth/login" },
          message: "Presmerovanie na prihlásenie...",
        };

      case PropertyErrorType.VALIDATION_ERROR:
        return {
          strategy: "fallback",
          params: { showForm: true },
          message: "Zobrazujem formulár na opravu údajov...",
        };

      case PropertyErrorType.UNKNOWN_ERROR:
      default:
        return {
          strategy: "fallback",
          params: { showErrorPage: true },
          message: "Zobrazujem chybovú stránku...",
        };
    }
  };

  /**
   * Get localized error messages for different contexts
   */
  const getLocalizedErrorMessage = (
    error: PropertyError,
    context: "list" | "detail" | "form" | "search" = "detail"
  ): string => {
    const baseMessage = getErrorMessage(error);

    switch (context) {
      case "list":
        if (error.type === PropertyErrorType.NOT_FOUND) {
          return "Žiadne nehnuteľnosti neboli nájdené.";
        }
        if (error.type === PropertyErrorType.NETWORK_ERROR) {
          return "Nepodarilo sa načítať zoznam nehnuteľností. Skontrolujte pripojenie.";
        }
        break;

      case "search":
        if (error.type === PropertyErrorType.NOT_FOUND) {
          return "Vyhľadávanie nenašlo žiadne výsledky. Skúste zmeniť kritériá.";
        }
        if (error.type === PropertyErrorType.VALIDATION_ERROR) {
          return "Neplatné vyhľadávacie kritériá. Skontrolujte zadané hodnoty.";
        }
        break;

      case "form":
        if (error.type === PropertyErrorType.VALIDATION_ERROR) {
          return "Formulár obsahuje chyby. Skontrolujte všetky polia.";
        }
        if (error.type === PropertyErrorType.PERMISSION_ERROR) {
          return "Nemáte oprávnenie na túto operáciu. Prihláste sa.";
        }
        break;

      case "detail":
      default:
        // Use base message for detail context
        break;
    }

    return baseMessage;
  };

  /**
   * Create error summary for multiple errors
   */
  const createErrorSummary = (errors: PropertyError[]): string => {
    if (errors.length === 0) return "";
    if (errors.length === 1) return getErrorMessage(errors[0]);

    const errorCounts = errors.reduce((acc, error) => {
      acc[error.type] = (acc[error.type] || 0) + 1;
      return acc;
    }, {} as Record<PropertyErrorType, number>);

    const summaryParts: string[] = [];

    if (errorCounts[PropertyErrorType.NOT_FOUND]) {
      summaryParts.push(
        `${
          errorCounts[PropertyErrorType.NOT_FOUND]
        } nehnuteľností nebolo nájdených`
      );
    }
    if (errorCounts[PropertyErrorType.NETWORK_ERROR]) {
      summaryParts.push(
        `${errorCounts[PropertyErrorType.NETWORK_ERROR]} chýb pripojenia`
      );
    }
    if (errorCounts[PropertyErrorType.DATABASE_ERROR]) {
      summaryParts.push(
        `${errorCounts[PropertyErrorType.DATABASE_ERROR]} chýb servera`
      );
    }

    return `Nastalo ${errors.length} chýb: ${summaryParts.join(", ")}.`;
  };

  return {
    handlePropertyError,
    logError,
    getErrorMessage,
    shouldRetry,
    getRecoveryAction,
    classifyError,
    // Additional utility methods
    getLocalizedErrorMessage,
    createErrorSummary,
  };
};

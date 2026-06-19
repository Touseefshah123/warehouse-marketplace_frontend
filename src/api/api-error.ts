/**
 * Shared API error contract and normalizer.
 *
 * Every API function should route its `catch` through `handleApiError` so that
 * network, server, and unexpected errors are converted into a single, consistent
 * `ApiError` shape that the rest of the app can rely on.
 *
 * See `.claude/rules/api-functions.md` (Rule 5).
 */

export interface ApiError {
  /** HTTP status code, or 0 for network / unknown errors. */
  status: number;
  message: string;
  /** e.g. "NETWORK_ERROR", "UNKNOWN_ERROR", or a backend `error_code`. */
  errorCode?: string;
}

interface AxiosLikeError {
  response?: {
    status: number;
    data?: { message?: string; error_code?: string };
  };
  request?: unknown;
  message?: string;
}

/**
 * Normalizes any axios/network error into a consistent `ApiError` and throws it.
 *
 * Always throws — the `never` return type is assignable to any return type,
 * so callers `return` it to satisfy control-flow analysis:
 *
 * ```ts
 * } catch (error) {
 *   return handleApiError(error, "Failed to fetch ...");
 * }
 * ```
 */
export const handleApiError = (
  error: unknown,
  fallbackMessage: string,
): never => {
  const err = error as AxiosLikeError;

  if (err.response) {
    throw {
      status: err.response.status,
      message: err.response.data?.message || fallbackMessage,
      errorCode: err.response.data?.error_code,
    } satisfies ApiError;
  }

  if (err.request) {
    throw {
      status: 0,
      message: "Cannot connect to server",
      errorCode: "NETWORK_ERROR",
    } satisfies ApiError;
  }

  throw {
    status: 0,
    message: err.message ?? "Unexpected error",
    errorCode: "UNKNOWN_ERROR",
  } satisfies ApiError;
};

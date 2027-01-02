/**
 * API Error Handling
 *
 * Custom error classes for API request failures.
 */

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  /**
   * HTTP status code
   */
  public readonly status: number;

  /**
   * Additional error details from the API
   */
  public readonly details?: Record<string, unknown>;

  /**
   * Whether the failed request was a write (anything but GET)
   */
  public readonly isWrite: boolean;

  /**
   * Method and path of the failed request, without its query (it may hold user input)
   */
  public readonly operation?: string;

  /**
   * Create a new API error
   *
   * @param message - Error message
   * @param status - HTTP status code
   * @param details - Additional error details
   * @param isWrite - Whether the failed request was a write
   * @param operation - Method and path of the failed request, without its query
   */
  constructor(
    message: string,
    status: number,
    details?: Record<string, unknown>,
    isWrite: boolean = false,
    operation?: string
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
    this.isWrite = isWrite;
    this.operation = operation;

    // Maintains proper stack trace for where our error was thrown (only available on V8)
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ApiError);
    }
  }

  /**
   * Check if this is an authentication error (401)
   */
  public isAuthError(): boolean {
    return this.status === 401;
  }

  /**
   * Check if this is a server error (5xx)
   */
  public isServerError(): boolean {
    return this.status >= 500 && this.status < 600;
  }

  /**
   * Check if this is a client error (4xx)
   */
  public isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }
}

/**
 * Network error class for connection failures
 */
export class NetworkError extends Error {
  constructor(
    message: string = 'Network request failed',
    /** Whether the failed request was a write: it may have been applied anyway. */
    public readonly isWrite: boolean = false
  ) {
    super(message);
    this.name = 'NetworkError';

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, NetworkError);
    }
  }
}

/**
 * Timeout error class for request timeouts
 */
export class TimeoutError extends Error {
  constructor(
    message: string = 'Request timeout',
    /** Whether the failed request was a write: it may have been applied anyway. */
    public readonly isWrite: boolean = false
  ) {
    super(message);
    this.name = 'TimeoutError';

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, TimeoutError);
    }
  }
}

/**
 * An error raised by the frontend whose message is written for the user and is
 * shown as is. Any other error's message is internal and is never displayed.
 */
export class DisplayError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DisplayError';
  }
}

/**
 * Logging Configuration
 *
 * Log level filtering, output formatting, and sampling for `@/lib/logger`.
 *
 * Every variable is read as a literal `process.env.X`. Next.js only inlines
 * that form into the browser bundle; `process.env[key]` is always undefined
 * there, so production used to fall back to the development defaults.
 *
 * @module config/logging
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

/** Log output format */
export type LogFormat = 'json' | 'pretty';

export interface LoggingConfig {
  /** Lowest level that is logged */
  level: LogLevel;
  /** Log output format */
  format: LogFormat;
  /** Sample rate (0.0 to 1.0) - 1.0 means log everything. Errors are never sampled. */
  sampleRate: number;
}

/**
 * Log level priority mapping
 * Higher number = higher priority
 */
export const logLevels: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

/** An unset or unknown NEXT_PUBLIC_LOG_LEVEL falls back to the environment's default. */
function getLogLevel(): LogLevel {
  const configured = process.env.NEXT_PUBLIC_LOG_LEVEL;
  if (configured && Object.hasOwn(logLevels, configured)) {
    return configured as LogLevel;
  }

  switch (process.env.NODE_ENV) {
    case 'production':
      return 'warn';
    case 'test':
      return 'error';
    default:
      return 'debug';
  }
}

function getLogFormat(): LogFormat {
  const configured = process.env.NEXT_PUBLIC_LOG_FORMAT;
  if (configured === 'json' || configured === 'pretty') {
    return configured;
  }
  return process.env.NODE_ENV === 'production' ? 'json' : 'pretty';
}

function getSampleRate(): number {
  const rate = Number(process.env.NEXT_PUBLIC_LOG_SAMPLE_RATE || 1);
  return Number.isNaN(rate) ? 1 : rate;
}

export const loggingConfig: LoggingConfig = {
  level: getLogLevel(),
  format: getLogFormat(),
  sampleRate: getSampleRate(),
};

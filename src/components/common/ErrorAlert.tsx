'use client';

import * as React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { getErrorMessage } from '@/utils/errorMessages';

/**
 * ErrorAlert Component Props
 */
interface ErrorAlertProps {
  /** Error object to display. If null, component renders nothing */
  error: Error | null;
  /** What to do when a write may have been applied (default: check the list, then retry) */
  afterUnknownWrite?: string;
  /** Texts for 4xx responses whose message is unknown, by status */
  statusMessages?: Readonly<Record<number, string>>;
  /** Optional callback when dismiss button is clicked */
  onDismiss?: () => void;
  /** Optional title for the alert */
  title?: string;
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * ErrorAlert Component
 *
 * A reusable error display component that shows an alert with an error message.
 * Renders nothing when error is null.
 *
 * Features:
 * - Displays the error in Japanese (see getErrorMessage)
 * - Optional dismiss button
 * - Customizable title
 * - Accessible with role="alert" and aria-live="polite"
 *
 * @example
 * ```tsx
 * <ErrorAlert
 *   error={new Error('Failed to save')}
 *   title="Save Error"
 *   onDismiss={() => clearError()}
 * />
 * ```
 */
export function ErrorAlert({
  error,
  afterUnknownWrite,
  statusMessages,
  onDismiss,
  title = 'エラー',
  className,
}: ErrorAlertProps) {
  // Don't render if there's no error
  if (!error) return null;

  return (
    <Alert
      variant="destructive"
      role="alert"
      aria-live="polite"
      className={cn('relative', className)}
    >
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>
        {getErrorMessage(error, afterUnknownWrite, statusMessages)}
      </AlertDescription>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="absolute right-2 top-2 p-1 opacity-70 hover:opacity-100 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-console-cyan"
          aria-label="エラーを閉じる"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </Alert>
  );
}

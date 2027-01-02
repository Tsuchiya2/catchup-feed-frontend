/**
 * ActiveToggle Component
 *
 * Interactive toggle control for admin users to enable/disable sources.
 * Includes loading states, error handling, and accessibility features.
 */

import * as React from 'react';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';
import { ApiError, NetworkError, TimeoutError } from '@/lib/api/errors';
import { cn } from '@/lib/utils';
import { getErrorMessage } from '@/utils/errorMessages';

/**
 * Props for the ActiveToggle component
 */
interface ActiveToggleProps {
  /** Source ID */
  sourceId: number;
  /** Source name for accessibility labels */
  sourceName: string;
  /** Active status as last reported by the server */
  active: boolean;
  /** Callback when toggle is changed */
  onToggle: (sourceId: number, newActive: boolean) => Promise<void>;
  /** Additional CSS classes */
  className?: string;
}

/**
 * Get user-friendly error message from error object
 *
 * @param error - Error object
 * @returns User-friendly error message
 */
function getToggleErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 403) {
      return 'この操作を行う権限がありません。';
    }
    if (error.status === 404) {
      return 'ソースが見つかりません。ページを再読み込みしてください。';
    }
    if (error.isServerError()) {
      return getErrorMessage(error);
    }
  }
  if (error instanceof NetworkError || error instanceof TimeoutError) {
    return getErrorMessage(error);
  }
  return 'ソースの状態を更新できませんでした。もう一度お試しください。';
}

/**
 * ActiveToggle Component
 *
 * Interactive toggle control for admin users to enable/disable sources.
 *
 * Memoized to prevent unnecessary re-renders, following the pattern
 * established by SourceCard and ArticleCard components.
 *
 * @example
 * ```tsx
 * <ActiveToggle
 *   sourceId={source.id}
 *   sourceName={source.name}
 *   active={source.active}
 *   onToggle={handleToggle}
 * />
 * ```
 */
export const ActiveToggle = React.memo(function ActiveToggle({
  sourceId,
  sourceName,
  active,
  onToggle,
  className,
}: ActiveToggleProps) {
  // The requested value while a request is in flight, otherwise null. `active`
  // is never copied into state, so the switch cannot drift from the server.
  const [pendingActive, setPendingActive] = React.useState<boolean | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const isToggling = pendingActive !== null;

  const handleToggle = async (checked: boolean) => {
    setPendingActive(checked);
    setError(null);

    try {
      await onToggle(sourceId, checked);
    } catch (err) {
      setError(getToggleErrorMessage(err));
    } finally {
      setPendingActive(null);
    }
  };

  /**
   * Auto-dismiss error message after 10 seconds
   */
  React.useEffect(() => {
    if (error) {
      const timeout = setTimeout(() => setError(null), 10_000);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  return (
    // `contents`: the error becomes its own full-width line of the parent's
    // flex-wrap row, so the switch and its neighbours stay where they are.
    <div className={cn('contents', className)}>
      <div className="flex items-center gap-2">
        <Switch
          checked={pendingActive ?? active}
          onCheckedChange={handleToggle}
          disabled={isToggling}
          aria-label={`${sourceName} の有効状態を切り替え`}
          aria-describedby={error ? `error-${sourceId}` : undefined}
        />
        {isToggling && <Loader2 className="h-4 w-4 animate-spin text-console-ink-faint" />}
      </div>

      {error && (
        <p
          id={`error-${sourceId}`}
          className="order-last basis-full font-mono text-[11px] text-destructive"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
});

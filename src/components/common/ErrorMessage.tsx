import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
import { getErrorMessage } from '@/utils/errorMessages';

interface ErrorMessageProps {
  error: Error | string;
  /** Texts for 4xx responses, by status (see getErrorMessage) */
  statusMessages?: Readonly<Record<number, string>>;
  onRetry?: () => void;
  className?: string;
}

export function ErrorMessage({ error, statusMessages, onRetry, className }: ErrorMessageProps) {
  const errorMessage =
    typeof error === 'string' ? error : getErrorMessage(error, undefined, statusMessages);

  return (
    <Alert variant="destructive" className={cn('', className)}>
      <AlertCircle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>{errorMessage}</span>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry} className="ml-4">
            再試行
          </Button>
        )}
      </AlertDescription>
    </Alert>
  );
}

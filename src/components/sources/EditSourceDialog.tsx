'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SourceForm } from './SourceForm';
import { useUpdateSource } from '@/hooks/useUpdateSource';
import { sourceToFormData } from '@/utils/sourceTransformers';
import { DEFAULT_SOURCE_LANG, SOURCE_TEST_IDS } from '@/constants/source';
import type { Source, SourceFormData } from '@/types/api';

/**
 * EditSourceDialog Component Props
 */
export interface EditSourceDialogProps {
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback when the dialog should close */
  onClose: () => void;
  /** Source to edit */
  source: Source;
  /** Optional callback when source is successfully updated */
  onSuccess?: () => void;
}

/**
 * EditSourceDialog Component
 *
 * A dialog for editing existing RSS/Atom feed sources.
 * Wraps SourceForm with Dialog UI and handles the update mutation.
 *
 * Features:
 * - Pre-populates form with current source data
 * - Optimistic updates with rollback on error
 * - Automatic cache invalidation on success
 * - Focus management (focus moves to dialog on open, returns to trigger on close)
 * - Accessible dialog with ARIA labels
 *
 * @example
 * ```tsx
 * function SourceCard({ source }: { source: Source }) {
 *   const [isOpen, setIsOpen] = useState(false);
 *
 *   return (
 *     <>
 *       <Button onClick={() => setIsOpen(true)}>Edit</Button>
 *       <EditSourceDialog
 *         isOpen={isOpen}
 *         onClose={() => setIsOpen(false)}
 *         source={source}
 *         onSuccess={() => console.log('Source updated!')}
 *       />
 *     </>
 *   );
 * }
 * ```
 */
export function EditSourceDialog({ isOpen, onClose, source, onSuccess }: EditSourceDialogProps) {
  const { mutateAsync, isPending, error, reset } = useUpdateSource();

  /**
   * Handle form submission
   * Sends only the fields the user changed. The backend keeps omitted ones, so a
   * change made elsewhere since the dialog opened (e.g. `active`) is not undone.
   */
  const handleSubmit = async (_data: SourceFormData, edited: Partial<SourceFormData>) => {
    try {
      await mutateAsync({
        id: source.id,
        // The backend reads an empty lang as "no change", so send the default.
        data: edited.lang === '' ? { ...edited, lang: DEFAULT_SOURCE_LANG } : edited,
      });
      reset();
      onSuccess?.();
      onClose();
    } catch {
      // Error is handled by the mutation's error state
      // and displayed via the error prop in SourceForm
    }
  };

  /**
   * Handle dialog close
   * Resets mutation state to clear any errors
   */
  const handleClose = () => {
    reset();
    onClose();
  };

  /**
   * Handle open change from Dialog
   * Called when dialog is closed via escape key or backdrop click
   */
  const handleOpenChange = (open: boolean) => {
    if (!open) {
      handleClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogContent data-testid={SOURCE_TEST_IDS.EDIT_DIALOG}>
        <DialogHeader>
          <DialogTitle>ソースを編集</DialogTitle>
          <DialogDescription>ソースの内容を編集します。</DialogDescription>
        </DialogHeader>

        <SourceForm
          mode="edit"
          initialData={sourceToFormData(source)}
          onSubmit={handleSubmit}
          isLoading={isPending}
          error={error}
          onCancel={handleClose}
        />
      </DialogContent>
    </Dialog>
  );
}

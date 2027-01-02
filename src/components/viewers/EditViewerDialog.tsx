'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ViewerForm } from './ViewerForm';
import { useUpdateViewer } from '@/hooks/useViewers';
import type { Viewer } from '@/types/api';
import type { ViewerFormData } from '@/utils/validation/viewerValidation';

interface EditViewerDialogProps {
  /** The viewer being edited (null = dialog hidden) */
  viewer: Viewer | null;
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback when the dialog should close */
  onClose: () => void;
  /** Optional callback when the viewer is successfully updated */
  onSuccess?: () => void;
}

/**
 * EditViewerDialog - dialog for editing a viewer account (D-27).
 *
 * Only the fields the user changed are saved; the rest keep the server's
 * current values (see useUpdateViewer). Blank password = keep the current one.
 */
export function EditViewerDialog({ viewer, isOpen, onClose, onSuccess }: EditViewerDialogProps) {
  const { mutateAsync, isPending, error, reset } = useUpdateViewer();

  const handleSubmit = async (_data: ViewerFormData, edited: Partial<ViewerFormData>) => {
    if (!viewer) {
      return;
    }
    try {
      await mutateAsync({ id: viewer.id, edited });
      reset();
      onSuccess?.();
      onClose();
    } catch {
      // Error surfaces through the mutation error state in ViewerForm
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!viewer) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>視聴者を編集</DialogTitle>
          <DialogDescription>
            {viewer.name}{' '}
            のアカウントを更新します。パスワード欄を空のままにすると現在のパスワードが維持されます。
          </DialogDescription>
        </DialogHeader>

        <ViewerForm
          key={viewer.id}
          mode="edit"
          initialData={{
            name: viewer.name,
            email: viewer.email,
            password: '',
          }}
          onSubmit={handleSubmit}
          isLoading={isPending}
          error={error}
          onCancel={handleClose}
        />
      </DialogContent>
    </Dialog>
  );
}

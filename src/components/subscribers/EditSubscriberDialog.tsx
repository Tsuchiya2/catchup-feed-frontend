'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { SubscriberForm } from './SubscriberForm';
import { useUpdateSubscriber } from '@/hooks/useSubscribers';
import type { Subscriber } from '@/types/api';
import type { SubscriberFormData } from '@/utils/validation/subscriberValidation';

interface EditSubscriberDialogProps {
  /** The subscriber being edited (null = dialog hidden) */
  subscriber: Subscriber | null;
  /** Whether the dialog is open */
  isOpen: boolean;
  /** Callback when the dialog should close */
  onClose: () => void;
  /** Optional callback when the friend is successfully updated */
  onSuccess?: () => void;
}

/**
 * EditSubscriberDialog - dialog for editing a friend.
 *
 * Only the fields the user changed are saved; the rest keep the server's
 * current values (see useUpdateSubscriber).
 */
export function EditSubscriberDialog({
  subscriber,
  isOpen,
  onClose,
  onSuccess,
}: EditSubscriberDialogProps) {
  const { mutateAsync, isPending, error, reset } = useUpdateSubscriber();

  const handleSubmit = async (_data: SubscriberFormData, edited: Partial<SubscriberFormData>) => {
    if (!subscriber) {
      return;
    }
    try {
      await mutateAsync({ id: subscriber.id, edited });
      reset();
      onSuccess?.();
      onClose();
    } catch {
      // Error surfaces through the mutation error state in SubscriberForm
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!subscriber) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>友人を編集</DialogTitle>
          <DialogDescription>
            {subscriber.name} の情報を更新します。変更した項目だけが保存されます —
            空にした項目は保存値も消えます。
          </DialogDescription>
        </DialogHeader>

        <SubscriberForm
          key={subscriber.id}
          mode="edit"
          initialData={{
            name: subscriber.name,
            email: subscriber.email ?? '',
            note: subscriber.note ?? '',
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

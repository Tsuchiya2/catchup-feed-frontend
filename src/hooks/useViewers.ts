/**
 * Viewer (read-only account, D-27) hooks
 *
 * React Query hooks for the admin-only viewer CRUD.
 *
 * Cache design:
 * - ['viewers'] - list (single flat list; no per-viewer detail endpoint)
 *
 * Writes invalidate on failure too: one may have been applied with only its
 * response lost, and a stale list would invite a duplicate submission.
 */

'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  getViewers,
  createViewer,
  updateViewer,
  setViewerActive,
  deleteViewer,
} from '@/lib/api/endpoints/viewers';
import type { ViewerCreateInput } from '@/types/api';
import { DisplayError } from '@/lib/api/errors';
import { ERROR_MESSAGES } from '@/utils/errorMessages';
import type { ViewerFormData } from '@/utils/validation/viewerValidation';

/**
 * Fetch all viewers (active and deactivated).
 */
export function useViewers(options?: { enabled?: boolean }) {
  const query = useQuery({
    queryKey: ['viewers'],
    queryFn: () => getViewers(),
    staleTime: 60000,
    retry: 1,
    enabled: options?.enabled ?? true,
  });

  return {
    viewers: query.data ?? [],
    isLoading: query.isLoading,
    error: query.error as Error | null,
    refetch: () => {
      query.refetch();
    },
  };
}

/**
 * Create a viewer (name, email and initial password all required).
 */
export function useCreateViewer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (input: ViewerCreateInput) => createViewer(input),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['viewers'] });
    },
  });

  return {
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error as Error | null,
    reset: mutation.reset,
  };
}

/**
 * Update a viewer's name/email; password only resets when provided.
 *
 * PUT requires both name and email, so the one the user did not edit is sent
 * with its current server value, not the one on screen (which may have been
 * changed elsewhere since the form opened).
 */
export function useUpdateViewer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async ({ id, edited }: { id: number; edited: Partial<ViewerFormData> }) => {
      // There is no GET /viewers/:id.
      const viewers = await getViewers({ retry: false });
      // The client returns undefined for an empty or malformed 200 body.
      if (!Array.isArray(viewers)) {
        throw new DisplayError(ERROR_MESSAGES.LATEST_UNAVAILABLE);
      }
      const latest = viewers.find((viewer) => viewer.id === id);
      if (!latest) {
        throw new DisplayError(ERROR_MESSAGES.VIEWER_NOT_FOUND);
      }
      return updateViewer(id, {
        name: edited.name ?? latest.name,
        email: edited.email ?? latest.email,
        // Omitting the key keeps the current password.
        ...(edited.password ? { password: edited.password } : {}),
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['viewers'] });
    },
  });

  return {
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error as Error | null,
    reset: mutation.reset,
  };
}

/**
 * Toggle a viewer's active state (logical deactivation — reversible,
 * enforced on their next request without waiting for JWT expiry).
 */
export function useSetViewerActive() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, active }: { id: number; active: boolean }) => setViewerActive(id, active),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['viewers'] });
    },
  });

  return {
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error as Error | null,
    reset: mutation.reset,
  };
}

/**
 * Delete a viewer PERMANENTLY (physical delete — confirm with the user
 * first; there is no undo).
 */
export function useDeleteViewer() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: number) => deleteViewer(id),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['viewers'] });
    },
  });

  return {
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error as Error | null,
    reset: mutation.reset,
  };
}

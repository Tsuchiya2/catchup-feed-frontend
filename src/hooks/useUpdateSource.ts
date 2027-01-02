/**
 * useUpdateSource Hook
 *
 * Custom React hook for updating an existing source.
 * Uses React Query mutation with optimistic updates and rollback on error.
 */

'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateSource } from '@/lib/api/endpoints/sources';
import type { Source, UpdateSourceInput, SourcesResponse } from '@/types/api';

/**
 * Update source hook return type
 */
interface UseUpdateSourceReturn {
  /** Function to update a source (fire and forget) */
  updateSource: (params: { id: number; data: UpdateSourceInput }) => void;
  /** Async function that can be awaited for completion */
  mutateAsync: (params: { id: number; data: UpdateSourceInput }) => Promise<void>;
  /** Whether an update operation is in progress */
  isPending: boolean;
  /** Error from the last update attempt, or null */
  error: Error | null;
  /** Function to reset mutation state */
  reset: () => void;
  /** Whether the mutation was successful */
  isSuccess: boolean;
}

/**
 * The Source fields an update changes (the backend keeps omitted and empty ones).
 */
function toChangedFields(data: UpdateSourceInput): Partial<Source> {
  return {
    ...(data.name && { name: data.name }),
    ...(data.feedURL && { feed_url: data.feedURL, url: data.feedURL }),
    ...(data.category && { category: data.category }),
    ...(data.lang && { lang: data.lang }),
    ...(data.kind && { kind: data.kind }),
    ...(data.active !== undefined && { active: data.active }),
  };
}

/**
 * Custom hook for updating sources
 *
 * Provides mutation function with optimistic updates and automatic cache invalidation.
 * On mutation start, optimistically updates the cache with the new values.
 * On error, rolls back only the fields this update changed, so other updates in
 * progress keep theirs.
 * Either way, invalidates the ['sources'] cache to refresh from the server.
 *
 * @returns Mutation function, loading state, error, and reset function
 *
 * @example
 * ```typescript
 * function EditSourceForm({ sourceId }: { sourceId: number }) {
 *   const { updateSource, isPending, error, reset } = useUpdateSource();
 *
 *   const handleSubmit = async () => {
 *     try {
 *       await updateSource({
 *         id: sourceId,
 *         data: {
 *           name: 'Updated Tech Blog',
 *           feedURL: 'https://techblog.com/feed.xml'
 *         }
 *       });
 *       console.log('Source updated!');
 *     } catch (err) {
 *       console.error('Failed to update source');
 *     }
 *   };
 *
 *   return (
 *     <button onClick={handleSubmit} disabled={isPending}>
 *       {isPending ? 'Updating...' : 'Update Source'}
 *     </button>
 *   );
 * }
 * ```
 */
export function useUpdateSource(): UseUpdateSourceReturn {
  const queryClient = useQueryClient();

  const patchSource = (id: number, fields: Partial<Source>) =>
    queryClient.setQueryData<SourcesResponse>(['sources'], (sources) =>
      sources?.map((source) => (source.id === id ? { ...source, ...fields } : source))
    );

  const mutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: UpdateSourceInput }) => {
      await updateSource(id, data);
    },
    onMutate: async ({ id, data }: { id: number; data: UpdateSourceInput }) => {
      // Cancel outgoing queries to avoid race conditions
      await queryClient.cancelQueries({ queryKey: ['sources'] });

      const changed = toChangedFields(data);
      const before = queryClient
        .getQueryData<SourcesResponse>(['sources'])
        ?.find((source) => source.id === id);

      // Optimistically update the cache with new values
      patchSource(id, changed);

      // Only the fields changed here, for rollback on error
      const rollback =
        before &&
        Object.fromEntries(
          (Object.keys(changed) as (keyof Source)[]).map((key) => [key, before[key]])
        );
      return { rollback };
    },
    onError: (_error, { id }, context) => {
      if (context?.rollback) {
        patchSource(id, context.rollback);
      }
    },
    // Also on failure: the write may have been applied with only its response lost.
    onSettled: () => {
      // Invalidate sources cache to refresh from server
      queryClient.invalidateQueries({ queryKey: ['sources'] });
    },
  });

  return {
    updateSource: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
    error: mutation.error as Error | null,
    reset: mutation.reset,
    isSuccess: mutation.isSuccess,
  };
}

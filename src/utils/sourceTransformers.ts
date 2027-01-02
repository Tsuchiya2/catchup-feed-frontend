/**
 * Source Data Transformation Utilities
 *
 * Functions for transforming source data between different formats
 * (API response, form data).
 */

import type { Source, SourceFormData } from '@/types/api';

/**
 * Converts a Source from API (snake_case) to SourceFormData for forms (camelCase).
 *
 * Transforms the snake_case `feed_url` property from the backend API response
 * to camelCase `feedURL` for use in frontend forms.
 *
 * @param source - Source entity from API response
 * @returns Form data object with camelCase properties
 *
 * @example
 * ```typescript
 * const source: Source = {
 *   id: 1,
 *   name: 'Tech News',
 *   feed_url: 'https://example.com/feed.xml',
 *   active: true
 * };
 *
 * const formData = sourceToFormData(source);
 * // Result: { name: 'Tech News', feedURL: 'https://example.com/feed.xml' }
 * ```
 */
export function sourceToFormData(source: Source): SourceFormData {
  return {
    name: source.name,
    feedURL: source.feed_url,
    category: source.category,
    lang: source.lang,
    // Sources fetched from a pre-Phase 2 backend may omit kind (= rss).
    kind: source.kind ?? 'rss',
  };
}

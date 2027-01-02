/**
 * Source-related constants for validation and testing
 */

/**
 * Validation limits for source fields
 */
export const SOURCE_LIMITS = {
  /** Maximum length for source name */
  NAME_MAX_LENGTH: 255,
  /** Maximum length for source URL */
  URL_MAX_LENGTH: 2048,
} as const;

/** Language the backend gives a source added without one (`sources.lang` DEFAULT) */
export const DEFAULT_SOURCE_LANG = 'en';

/**
 * Test IDs for source-related components
 * Used for automated testing and accessibility
 */
export const SOURCE_TEST_IDS = {
  /** Source card container */
  CARD: 'source-card',
  /** Edit button for source */
  EDIT_BUTTON: 'source-edit-button',
  /** Edit dialog container */
  EDIT_DIALOG: 'source-edit-dialog',
  /** Name input field */
  NAME_INPUT: 'source-name-input',
  /** URL input field */
  URL_INPUT: 'source-url-input',
  /** Category input field */
  CATEGORY_INPUT: 'source-category-input',
  /** Lang input field */
  LANG_INPUT: 'source-lang-input',
  /** Kind select field */
  KIND_SELECT: 'source-kind-select',
  /** Kind badge on the source card */
  KIND_BADGE: 'source-kind-badge',
  /** Save button */
  SAVE_BUTTON: 'source-save-button',
  /** Cancel button */
  CANCEL_BUTTON: 'source-cancel-button',
  /** Delete button for source */
  DELETE_BUTTON: 'source-delete-button',
  /** Delete confirmation dialog */
  DELETE_DIALOG: 'source-delete-dialog',
  /** Confirm delete button */
  DELETE_CONFIRM_BUTTON: 'source-delete-confirm-button',
  /** Cancel delete button */
  DELETE_CANCEL_BUTTON: 'source-delete-cancel-button',
  /** Delete error message */
  DELETE_ERROR: 'source-delete-error',
} as const;

/**
 * ARIA labels for source-related components
 * Provides accessible labels for screen readers
 */
export const SOURCE_ARIA_LABELS = {
  /** Generate ARIA label for edit button */
  EDIT_BUTTON: (name: string) => `ソースを編集: ${name}`,
  /** ARIA label for name input */
  NAME_INPUT: 'ソース名',
  /** ARIA label for URL input */
  URL_INPUT: 'フィード URL',
  /** ARIA label for category input */
  CATEGORY_INPUT: 'カテゴリ',
  /** ARIA label for lang input */
  LANG_INPUT: '言語',
  /** ARIA label for kind select */
  KIND_SELECT: 'ソース種別',
  /** ARIA label for save button */
  SAVE_BUTTON: '変更を保存',
  /** ARIA label for cancel button */
  CANCEL_BUTTON: '編集をキャンセル',
  /** Generate ARIA label for delete button */
  DELETE_BUTTON: (name: string) => `ソースを削除: ${name}`,
  /** Generate ARIA label for delete confirm button */
  DELETE_CONFIRM_BUTTON: (name: string) => `${name} の削除を確定`,
  /** ARIA label for delete cancel button */
  DELETE_CANCEL_BUTTON: '削除をキャンセル',
} as const;

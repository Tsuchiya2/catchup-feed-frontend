/**
 * Centralized Error Messages
 *
 * Provides user-friendly error messages for form validation and API errors.
 * Ensures consistent error messaging across the application.
 */

import { ApiError, NetworkError, TimeoutError } from '@/lib/api/errors';

/**
 * Collection of user-facing error messages
 * Used for form validation and display purposes
 */
export const ERROR_MESSAGES = {
  NAME_REQUIRED: 'Name is required',
  NAME_MAX_LENGTH: 'Maximum 255 characters allowed',
  URL_REQUIRED: 'Feed URL is required',
  URL_INVALID: 'Please enter a valid URL',
  URL_MAX_LENGTH: 'Maximum 2048 characters allowed',
  CATEGORY_REQUIRED: 'Category is required',
  CATEGORY_MAX_LENGTH: 'Maximum 100 characters allowed',
  LANG_MAX_LENGTH: 'Maximum 20 characters allowed',
  LATEST_UNAVAILABLE:
    '最新の内容を取得できなかったため、保存していません。もう一度お試しください。',
  VIEWER_NOT_FOUND:
    'この視聴者は見つかりませんでした。すでに削除されている可能性があります。一覧を確認してください。',
} as const;

/**
 * Type for error message keys
 */
export type ErrorMessageKey = keyof typeof ERROR_MESSAGES;

/** What to do after a write whose outcome is unknown. */
const CHECK_BEFORE_RETRY =
  '操作は完了している場合があります。一覧を確認してから、もう一度お試しください。';

/**
 * Text to show for a failed API request.
 *
 * Connection failures, timeouts and 5xx carry English or internal messages
 * (the request URL, "internal server error"), so they are replaced here. After
 * one of those a write may still have been applied with only its response lost,
 * and the text says so. Every other message, such as a validation error from
 * the server, is returned as is.
 *
 * @param error - Error thrown by the API client
 * @param afterUnknownWrite - What to do when a write may have been applied
 */
export function getErrorMessage(error: Error, afterUnknownWrite = CHECK_BEFORE_RETRY): string {
  if (error instanceof NetworkError || error instanceof TimeoutError) {
    return error.isWrite
      ? `サーバーに接続できませんでした。${afterUnknownWrite}`
      : 'サーバーに接続できませんでした。通信環境を確認するか、時間をおいてもう一度お試しください。';
  }
  if (error instanceof ApiError && error.isServerError()) {
    return error.isWrite
      ? `サーバーで問題が発生しました。${afterUnknownWrite}`
      : 'サーバーで問題が発生しました。時間をおいて、もう一度お試しください。';
  }
  return error.message;
}

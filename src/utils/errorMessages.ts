/**
 * Centralized Error Messages
 *
 * Provides user-friendly error messages for form validation and API errors.
 * Ensures consistent error messaging across the application.
 */

import { SOURCE_CONFIG } from '@/config/sourceConfig';
import { SUBSCRIBER_LIMITS } from '@/constants/subscriber';
import { VIEWER_LIMITS } from '@/constants/viewer';
import { ApiError, DisplayError, NetworkError, TimeoutError } from '@/lib/api/errors';
import { logger } from '@/lib/logger';

/**
 * Collection of user-facing error messages.
 * Field errors (shown under an input) carry no final 「。」 and fit one line at
 * 390px: a second line moves the save button as the field loses focus, and the
 * tap misses it.
 */
export const ERROR_MESSAGES = {
  NAME_REQUIRED: '名前を入力してください',
  NAME_MAX_LENGTH: `名前は ${SOURCE_CONFIG.NAME_MAX_LENGTH} 文字以内で入力してください`,
  URL_REQUIRED: 'フィード URL を入力してください',
  URL_INVALID: 'http(s):// で始まる URL を入力してください',
  URL_MAX_LENGTH: `フィード URL は ${SOURCE_CONFIG.URL_MAX_LENGTH} 文字以内で入力してください`,
  CATEGORY_REQUIRED: 'カテゴリを入力してください',
  CATEGORY_MAX_LENGTH: `カテゴリは ${SOURCE_CONFIG.CATEGORY_MAX_LENGTH} 文字以内で入力してください`,
  LANG_MAX_LENGTH: `言語は ${SOURCE_CONFIG.LANG_MAX_LENGTH} 文字以内で入力してください`,
  EMAIL_REQUIRED: 'メールアドレスを入力してください',
  EMAIL_INVALID: 'メールアドレスの形式が正しくありません',
  EMAIL_MAX_LENGTH: `メールアドレスは ${VIEWER_LIMITS.EMAIL_MAX_LENGTH} 文字以内で入力してください`,
  NOTE_MAX_LENGTH: `メモは ${SUBSCRIBER_LIMITS.NOTE_MAX_LENGTH} 文字以内で入力してください`,
  PASSWORD_REQUIRED: 'パスワードを入力してください',
  PASSWORD_TOO_SHORT: `${VIEWER_LIMITS.PASSWORD_MIN_BYTES} バイト(半角 ${VIEWER_LIMITS.PASSWORD_MIN_BYTES} 文字)以上にしてください`,
  PASSWORD_TOO_LONG: `${VIEWER_LIMITS.PASSWORD_MAX_BYTES} バイト(半角 ${VIEWER_LIMITS.PASSWORD_MAX_BYTES} 文字)以内にしてください`,
  FEED_URL_TAKEN:
    'このフィード URL はすでに登録されています。別の URL を入力するか、登録済みのソースを確認してください。',
  /** On edit the URL can also belong to a deleted source, which adding it restores. */
  FEED_URL_TAKEN_ON_EDIT:
    'このフィード URL はすでに登録されています。別の URL を入力してください。一覧に見当たらない場合は、以前に削除したソースの URL です。「ソースを追加」から登録すると元に戻せます。',
  SOURCE_NOT_SAVED:
    'ソースを保存できませんでした。フィード URL が、まだ登録されておらず、インターネットに公開されている http(s):// の URL かを確認してください。問題がなければ、時間をおいてもう一度お試しください。',
  EMAIL_TAKEN:
    'このメールアドレスは、すでに別の視聴者に登録されています。別のメールアドレスを入力してください。',
  KEYWORD_INVALID:
    '検索キーワードが長すぎるか、語の数が多すぎます。減らして、もう一度お試しください。',
  LATEST_UNAVAILABLE:
    '最新の内容を取得できなかったため、保存していません。もう一度お試しください。',
  VIEWER_NOT_FOUND:
    'この視聴者は見つかりませんでした。すでに削除されている可能性があります。一覧を確認してください。',
  UNEXPECTED: '予期しない問題が発生しました。時間をおいて、もう一度お試しください。',
} as const;

const ID_INVALID = '対象を特定できませんでした。一覧から開き直して、もう一度お試しください。';

/**
 * Backend messages (an API contract, kept in English — D-55) and their text on
 * screen. Keys are the Go error constants verbatim. The backend masks the ones
 * without a word such as "invalid" as "internal server error" even on a 4xx
 * (respond.SafeError), so a screen that can say more passes `statusMessages`.
 */
const SERVER_MESSAGES: ReadonlyMap<string, string> = new Map([
  // Friends and viewers
  ['name is required', `${ERROR_MESSAGES.NAME_REQUIRED}。`],
  ['email is invalid', `${ERROR_MESSAGES.EMAIL_INVALID}。入力した内容を確認してください。`],
  ['email is already registered', ERROR_MESSAGES.EMAIL_TAKEN],
  [
    'password is required and must be at least 8 characters',
    `パスワードは ${ERROR_MESSAGES.PASSWORD_TOO_SHORT}。`,
  ],
  [
    'password is invalid: must be at most 72 bytes',
    `パスワードは ${ERROR_MESSAGES.PASSWORD_TOO_LONG}。`,
  ],
  ['viewer not found', ERROR_MESSAGES.VIEWER_NOT_FOUND],
  ['subscriber not found', 'この友人は見つかりませんでした。一覧を確認してください。'],
  ['token not found', 'このトークンは見つかりませんでした。一覧を確認してください。'],
  [
    'token cannot be issued: subscriber is deactivated',
    'この友人は無効化されているため、新しいトークンは発行できません。',
  ],
  // Sources
  [
    'source not found',
    'このソースは見つかりませんでした。すでに削除されている可能性があります。一覧を確認してください。',
  ],
  ['source with this feed URL already exists', ERROR_MESSAGES.FEED_URL_TAKEN],
  ['name, feedURL and category required', '名前・フィード URL・カテゴリをすべて入力してください。'],
  ["validation error on field 'name': is required", `${ERROR_MESSAGES.NAME_REQUIRED}。`],
  ["validation error on field 'feedURL': is required", `${ERROR_MESSAGES.URL_REQUIRED}。`],
  ["validation error on field 'category': is required", `${ERROR_MESSAGES.CATEGORY_REQUIRED}。`],
  [
    "validation error on field 'kind': must be one of rss, youtube, podcast, newsletter",
    '種別を選び直してください。',
  ],
  ["validation error on field 'id': must be positive", ID_INVALID],
  ['URL is required', `${ERROR_MESSAGES.URL_REQUIRED}。`],
  ['url must not exceed 2048 characters', `${ERROR_MESSAGES.URL_MAX_LENGTH}。`],
  [
    'url cannot point to private network',
    'このフィード URL は、家庭内や社内などの閉じたネットワークを指しているため使えません。インターネットに公開されている URL を入力してください。',
  ],
  // Articles and shared
  [
    'article not found',
    'この記事は見つかりませんでした。すでに削除されている可能性があります。一覧を確認してください。',
  ],
  [
    'invalid date range: from date must be before or equal to to date',
    '終了日は開始日以降にしてください。',
  ],
  ['invalid id', ID_INVALID],
  ['invalid article ID', ID_INVALID],
  ['forbidden', 'この操作を行う権限がありません。'],
]);

/** Wrappers whose remainder varies (it quotes the input), so only the wrapper is matched. */
const SERVER_MESSAGE_CONTEXTS: ReadonlyMap<string, string> = new Map([
  ['validate feed URL', `フィード URL の形式が正しくありません。${ERROR_MESSAGES.URL_INVALID}。`],
  ['invalid keyword', ERROR_MESSAGES.KEYWORD_INVALID],
  ['invalid from date', '開始日の形式が正しくありません。選び直してください。'],
  ['invalid to date', '終了日の形式が正しくありません。選び直してください。'],
]);

/** Text for a 4xx whose message is unknown. */
const STATUS_MESSAGES: Readonly<Record<number, string>> = {
  400: '入力内容に問題があるため、処理できませんでした。内容を確認して、もう一度お試しください。',
  401: 'ログインの有効期限が切れました。もう一度ログインしてください。',
  403: 'この操作を行う権限がありません。',
  404: '対象のデータが見つかりませんでした。すでに削除されている可能性があります。一覧を確認してください。',
  409: 'すでに登録されている内容か、ほかの操作と重なったため、処理できませんでした。一覧を確認してから、もう一度お試しください。',
  429: '短い時間に操作が集中しました。1分ほど待ってから、もう一度お試しください。',
};
const OTHER_STATUS_MESSAGE = '処理できませんでした。時間をおいて、もう一度お試しください。';

/**
 * Go wraps errors as "context: cause", so the whole message is looked up first
 * and then each remainder after a ": ". Whole causes only, never substrings:
 * user input quoted in a message must not select an unrelated text.
 */
function translateServerMessage(message: string): string | undefined {
  const parts = message.trim().split(': ');
  for (let i = 0; i < parts.length; i++) {
    const known = SERVER_MESSAGES.get(parts.slice(i).join(': '));
    if (known) return known;
  }
  return SERVER_MESSAGE_CONTEXTS.get(parts[0] ?? '');
}

/**
 * Type for error message keys
 */
export type ErrorMessageKey = keyof typeof ERROR_MESSAGES;

/** What to do after a write whose outcome is unknown. */
const CHECK_BEFORE_RETRY =
  '操作は完了している場合があります。一覧を確認してから、もう一度お試しください。';

/**
 * Text to show for a failed request. Always Japanese (D-55).
 *
 * After a connection failure, timeout or 5xx, a write may still have been
 * applied with only its response lost, and the text says so. Known 4xx messages
 * are translated; unknown ones become a text per status. The original is left
 * to {@link logUntranslatedError}.
 *
 * @param error - Error thrown by the API client
 * @param afterUnknownWrite - What to do when a write may have been applied
 * @param statusMessages - Texts by 4xx status, where the caller can say more than
 *   the general one. Used for unknown messages, and for any 409: one operation
 *   has one kind of conflict, and the caller knows what to do about it
 */
export function getErrorMessage(
  error: Error,
  afterUnknownWrite = CHECK_BEFORE_RETRY,
  statusMessages: Readonly<Record<number, string>> = {}
): string {
  if (error instanceof DisplayError) {
    return error.message;
  }
  if (error instanceof NetworkError || error instanceof TimeoutError) {
    return error.isWrite
      ? `サーバーに接続できませんでした。${afterUnknownWrite}`
      : 'サーバーに接続できませんでした。通信環境を確認するか、時間をおいてもう一度お試しください。';
  }
  if (error instanceof ApiError) {
    if (error.isServerError()) {
      return error.isWrite
        ? `サーバーで問題が発生しました。${afterUnknownWrite}`
        : 'サーバーで問題が発生しました。時間をおいて、もう一度お試しください。';
    }
    const ofCaller = statusMessages[error.status];
    if (error.status === 409 && ofCaller) {
      return ofCaller;
    }
    return (
      translateServerMessage(error.message) ??
      ofCaller ??
      STATUS_MESSAGES[error.status] ??
      OTHER_STATUS_MESSAGE
    );
  }
  return ERROR_MESSAGES.UNEXPECTED;
}

/** Removes what may be user input or a secret: quoted text, URLs, emails, query strings, long tokens. */
function redact(message: string): string {
  return message
    .replace(/(['"])[\s\S]*\1/g, '$1…$1')
    .replace(/https?:\/\/\S+/gi, '[url]')
    .replace(/\S+@\S+/g, '[email]')
    .replace(/\?\S+/g, '?…')
    .replace(/[\w-]{20,}/g, '[token]')
    .slice(0, 200);
}

/**
 * Logs the original message of an error that the screen shows only as a general
 * text. 401 is left out: it is a wrong password or an expired session.
 */
export function logUntranslatedError(error: unknown): void {
  if (error instanceof ApiError) {
    if (error.isClientError() && !error.isAuthError() && !translateServerMessage(error.message)) {
      logger.warn('Untranslated API error', {
        status: error.status,
        original: redact(error.message),
      });
    }
  } else if (
    error instanceof Error &&
    !(error instanceof DisplayError) &&
    !(error instanceof NetworkError) &&
    !(error instanceof TimeoutError)
  ) {
    logger.warn('Unexpected error', { name: error.name, original: redact(error.message) });
  }
}

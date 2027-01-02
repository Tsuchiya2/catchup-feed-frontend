import { afterEach, describe, expect, it, vi } from 'vitest';
import { ApiError, DisplayError, NetworkError, TimeoutError } from '@/lib/api/errors';
import { logger } from '@/lib/logger';
import { ERROR_MESSAGES, getErrorMessage, logUntranslatedError } from './errorMessages';

const RAW = 'Failed to connect to https://api.example.test/sources';

/** Latin words that belong in the Japanese texts. */
const withoutTerms = (text: string) => text.replace(/URL|http\(s\):\/\//g, '');

const write = (message: string, status: number) => new ApiError(message, status, undefined, true);

describe('getErrorMessage', () => {
  it.each([
    ['NetworkError', new NetworkError(RAW)],
    ['TimeoutError', new TimeoutError(RAW)],
    ['5xx', new ApiError('internal server error', 503)],
  ])('read, %s: Japanese only, without claiming that something was applied', (_name, error) => {
    const message = getErrorMessage(error);
    expect(message).not.toMatch(/[a-z]/i);
    expect(message).not.toContain('完了している場合');
    expect(message).toContain('もう一度お試しください');
  });

  it.each([
    ['NetworkError', new NetworkError(RAW, true)],
    ['TimeoutError', new TimeoutError(RAW, true)],
    ['5xx', write('internal server error', 503)],
  ])('write, %s: says that it may have been applied', (_name, error) => {
    const message = getErrorMessage(error);
    expect(message).not.toMatch(/[a-z]/i);
    expect(message).toContain('操作は完了している場合があります。一覧を確認してから');
    expect(getErrorMessage(error, '別の案内。')).toMatch(/。別の案内。$/);
  });

  // The backend's messages. Some are masked as "internal server error" today.
  it.each([
    [400, 'name is required', '名前を入力'],
    [400, 'email is invalid', 'メールアドレスの形式'],
    [409, 'email is already registered', 'すでに別の視聴者に登録'],
    [400, 'password is required and must be at least 8 characters', 'パスワードは 8 バイト'],
    [400, 'password is invalid: must be at most 72 bytes', 'パスワードは 72 バイト'],
    [404, 'viewer not found', 'この視聴者は見つかりません'],
    [404, 'subscriber not found', 'この友人は見つかりません'],
    [404, 'token not found', 'このトークンは見つかりません'],
    [409, 'token cannot be issued: subscriber is deactivated', 'この友人は無効化されている'],
    [404, 'source not found', 'このソースは見つかりません'],
    [400, 'source with this feed URL already exists', 'このフィード URL はすでに登録'],
    [400, 'name, feedURL and category required', '名前・フィード URL・カテゴリ'],
    [400, "validation error on field 'name': is required", '名前を入力'],
    [400, "validation error on field 'feedURL': is required", 'フィード URL を入力'],
    [400, "validation error on field 'category': is required", 'カテゴリを入力'],
    [
      400,
      "validation error on field 'kind': must be one of rss, youtube, podcast, newsletter",
      '種別',
    ],
    [400, "validation error on field 'id': must be positive", '対象を特定できません'],
    [400, "validate feed URL: validation error on field 'url': URL is required", 'を入力'],
    [
      400,
      "validate feed URL: validation error on field 'url': url must not exceed 2048 characters",
      '2048 文字以内',
    ],
    [
      400,
      "validate feed URL: validation error on field 'url': URL must use http or https scheme",
      'フィード URL の形式',
    ],
    [
      400,
      "validate feed URL: validation error on field 'url': URL must have a valid host",
      'フィード URL の形式',
    ],
    [
      400,
      'validate feed URL: parse URL: parse "https://a b/": invalid character " " in host name',
      'フィード URL の形式',
    ],
    [
      400,
      "validate feed URL: validation error on field 'url': url cannot point to private network",
      '閉じたネットワーク',
    ],
    [404, 'article not found', 'この記事は見つかりません'],
    [400, 'invalid id', '対象を特定できません'],
    [400, 'invalid article ID', '対象を特定できません'],
    [400, 'invalid keyword: too many keywords: got 11, maximum 10 allowed', '検索キーワード'],
    [
      400,
      "invalid keyword: keyword 'x: email is invalid, y' exceeds maximum length of 100 characters",
      '検索キーワード',
    ],
    [400, "invalid from date: invalid date format 'x': expected ISO 8601 format", '開始日'],
    [400, "invalid to date: invalid date format 'x': expected ISO 8601 format", '終了日の形式'],
    [400, 'invalid date range: from date must be before or equal to to date', '終了日は開始日以降'],
    [403, 'forbidden', '権限がありません'],
  ])('translates %i "%s"', (status, original, expected) => {
    const message = getErrorMessage(write(original, status));
    expect(message).toContain(expected);
    expect(withoutTerms(message)).not.toMatch(/[a-z]/i);
  });

  it('finds the cause behind a context added later', () => {
    expect(getErrorMessage(write('update viewer: email is already registered', 409))).toBe(
      getErrorMessage(write('email is already registered', 409))
    );
  });

  it('does not pick a text because a known message appears inside another one', () => {
    expect(getErrorMessage(write('the email is invalid here', 400))).toBe(
      getErrorMessage(write('anything', 400))
    );
  });

  it.each([400, 401, 403, 404, 405, 409, 413, 422, 429])(
    'unknown %i: a text for the status, without the original',
    (status) => {
      for (const original of ['something new', 'internal server error', '']) {
        const message = getErrorMessage(write(original, status));
        expect(message).toMatch(/。$/);
        expect(message).not.toMatch(/[a-z]/i);
      }
    }
  );

  it('prefers a known message, then the texts of the caller, then the general one', () => {
    const texts = { 400: '呼び出し側の文。' };
    expect(getErrorMessage(write('email is invalid', 400), undefined, texts)).toContain('形式');
    expect(getErrorMessage(write('something new', 400), undefined, texts)).toBe('呼び出し側の文。');
    expect(getErrorMessage(write('something new', 404), undefined, texts)).toContain('見つかり');
  });

  it('prefers the text of the caller for a 409', () => {
    const error = write('source with this feed URL already exists', 409);
    expect(getErrorMessage(error, undefined, { 409: '呼び出し側の文。' })).toBe('呼び出し側の文。');
  });

  it('shows only messages written for the user as they are', () => {
    expect(getErrorMessage(new DisplayError(ERROR_MESSAGES.LATEST_UNAVAILABLE))).toBe(
      ERROR_MESSAGES.LATEST_UNAVAILABLE
    );
    expect(getErrorMessage(new Error('Invalid paginated response from /articles'))).toBe(
      ERROR_MESSAGES.UNEXPECTED
    );
  });
});

describe('logUntranslatedError', () => {
  afterEach(() => vi.restoreAllMocks());

  it('logs the original of an unknown 4xx, without user input or secrets', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    logUntranslatedError(
      write(
        `bad value "it's private" for a@example.test at https://u:p@example.test/x ${'k'.repeat(43)} rejected`,
        422
      )
    );
    expect(warn).toHaveBeenCalledExactlyOnceWith('Untranslated API error', {
      status: 422,
      original: 'bad value "…" for [email] at [url] [token] rejected',
    });
  });

  it('logs an unexpected error', () => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    logUntranslatedError(new Error('Invalid paginated response from /articles?keyword=x'));
    expect(warn).toHaveBeenCalledExactlyOnceWith('Unexpected error', {
      name: 'Error',
      original: 'Invalid paginated response from /articles?…',
    });
  });

  it.each([
    ['a translated message', write('email is invalid', 400)],
    ['401', new ApiError('Request failed with status 401', 401)],
    ['5xx', write('internal server error', 500)],
    ['a connection failure', new NetworkError(RAW)],
    ['a message written for the user', new DisplayError(ERROR_MESSAGES.VIEWER_NOT_FOUND)],
  ])('does not log %s', (_name, error) => {
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
    logUntranslatedError(error);
    expect(warn).not.toHaveBeenCalled();
  });
});

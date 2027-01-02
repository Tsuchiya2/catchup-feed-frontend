import { describe, expect, it } from 'vitest';
import { ApiError, NetworkError, TimeoutError } from '@/lib/api/errors';
import { getErrorMessage } from './errorMessages';

const RAW = 'Failed to connect to https://api.example.test/sources';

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
    ['5xx', new ApiError('internal server error', 503, undefined, true)],
  ])('write, %s: says that it may have been applied', (_name, error) => {
    const message = getErrorMessage(error);
    expect(message).not.toMatch(/[a-z]/i);
    expect(message).toContain('操作は完了している場合があります。一覧を確認してから');
    expect(getErrorMessage(error, '別の案内。')).toMatch(/。別の案内。$/);
  });

  it('keeps every other message, such as a validation error from the server', () => {
    expect(getErrorMessage(new ApiError('email is invalid', 400, undefined, true))).toBe(
      'email is invalid'
    );
    expect(getErrorMessage(new Error('something'))).toBe('something');
  });
});

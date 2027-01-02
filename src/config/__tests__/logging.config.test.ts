import { afterEach, describe, expect, it, vi } from 'vitest';

async function load(env: Record<string, string>) {
  vi.resetModules();
  for (const name of ['LEVEL', 'FORMAT', 'SAMPLE_RATE']) {
    vi.stubEnv(`NEXT_PUBLIC_LOG_${name}`, '');
  }
  for (const [name, value] of Object.entries(env)) {
    vi.stubEnv(name, value);
  }
  return (await import('../logging.config')).loggingConfig;
}

// That the browser bundle sees these values is checked in tests/pwa/logging.spec.ts.
describe('loggingConfig', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ['production', { level: 'warn', format: 'json', sampleRate: 1 }],
    ['development', { level: 'debug', format: 'pretty', sampleRate: 1 }],
    ['test', { level: 'error', format: 'pretty', sampleRate: 1 }],
  ])('defaults in %s', async (NODE_ENV, expected) => {
    expect(await load({ NODE_ENV })).toEqual(expected);
  });

  it('uses the configured values', async () => {
    expect(
      await load({
        NODE_ENV: 'production',
        NEXT_PUBLIC_LOG_LEVEL: 'info',
        NEXT_PUBLIC_LOG_FORMAT: 'pretty',
        NEXT_PUBLIC_LOG_SAMPLE_RATE: '0',
      })
    ).toEqual({ level: 'info', format: 'pretty', sampleRate: 0 });
  });

  it('falls back to the defaults for unknown values', async () => {
    expect(
      await load({
        NODE_ENV: 'production',
        NEXT_PUBLIC_LOG_LEVEL: 'verbose',
        NEXT_PUBLIC_LOG_FORMAT: 'xml',
        NEXT_PUBLIC_LOG_SAMPLE_RATE: 'all',
      })
    ).toEqual({ level: 'warn', format: 'json', sampleRate: 1 });
  });
});

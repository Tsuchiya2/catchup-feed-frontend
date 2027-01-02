/**
 * 友人・視聴者の保存は、直前に取り直した最新値に編集した項目だけを重ねる。
 * 取り直せなければ PUT を送らない(友人の PUT は全置換で、メールとメモが消える)。
 *
 * API クライアントは実物を使い、fetch だけを差し替える。
 */
import { act, renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createElement, type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useUpdateSubscriber } from '@/hooks/useSubscribers';
import { useUpdateViewer } from '@/hooks/useViewers';
import { ERROR_MESSAGES, getErrorMessage } from '@/utils/errorMessages';

const ID = 1;
const common = { id: ID, name: 'Alice', created_at: '2026-01-01T00:00:00Z', deactivated_at: null };

const staleSubscriber = { ...common, email: 'old@example.test', note: 'old note' };
const latestSubscriber = { ...common, email: 'new@example.test', note: 'new note' };
const staleViewer = { ...common, email: 'old@example.test', active: true };
const latestViewer = { ...common, email: 'new@example.test', active: true };

const cases = [
  {
    label: '友人',
    useUpdate: useUpdateSubscriber,
    latestUrl: /\/subscribers\/1$/,
    caches: [
      { key: ['subscribers'], data: [staleSubscriber] },
      { key: ['subscribers', ID], data: staleSubscriber },
    ],
    latestBody: latestSubscriber as unknown,
    expectedPut: { name: 'Alicia', email: 'new@example.test', note: 'new note' },
  },
  {
    label: '視聴者',
    useUpdate: useUpdateViewer,
    latestUrl: /\/viewers$/,
    caches: [{ key: ['viewers'], data: [staleViewer] }],
    latestBody: [latestViewer] as unknown,
    expectedPut: { name: 'Alicia', email: 'new@example.test' },
  },
];

const fetchMock = vi.fn<typeof fetch>();

const json =
  (body: unknown, status = 200) =>
  () =>
    Promise.resolve(Response.json(body, { status }));
const text = (body: string) => () => Promise.resolve(new Response(body, { status: 200 }));

/** Answer GET with `respond`, and every PUT with a plausible record. */
function mockGet(respond: () => Promise<Response>) {
  fetchMock.mockImplementation((_url, init) =>
    init?.method === 'PUT' ? json({ ...common, name: 'Alicia' })() : respond()
  );
}

const requests = (method: string) =>
  fetchMock.mock.calls.filter(([, init]) => (init?.method ?? 'GET') === method);

describe.each(cases)(
  '$label の保存',
  ({ useUpdate, latestUrl, caches, latestBody, expectedPut }) => {
    let queryClient: QueryClient;

    beforeEach(() => {
      vi.useFakeTimers();
      vi.stubGlobal('fetch', fetchMock);
      queryClient = new QueryClient();
      for (const { key, data } of caches) queryClient.setQueryData(key, data);
    });

    afterEach(() => {
      queryClient.clear();
      fetchMock.mockReset();
      vi.unstubAllGlobals();
      vi.useRealTimers();
    });

    /** Save a name-only edit; resolves to the error, or undefined on success. */
    async function save(): Promise<unknown> {
      const wrapper = ({ children }: { children: ReactNode }) =>
        createElement(QueryClientProvider, { client: queryClient }, children);
      const { result } = renderHook(() => useUpdate(), { wrapper });
      let error: unknown;
      await act(async () => {
        const saved = result.current
          .mutateAsync({ id: ID, edited: { name: 'Alicia' } })
          .then(() => undefined)
          .catch((e: unknown) => {
            error = e;
          });
        // Long enough for the client's GET retries, had they been left on.
        await vi.advanceTimersByTimeAsync(60_000);
        await saved;
      });
      return error;
    }

    it('一覧のキャッシュが古くても、最新値に編集した項目だけを重ねて送る', async () => {
      mockGet(json(latestBody));

      expect(await save()).toBeUndefined();

      expect(requests('GET').map(([url]) => url)).toEqual([expect.stringMatching(latestUrl)]);
      expect(requests('PUT').map(([, init]) => JSON.parse(String(init?.body)))).toEqual([
        expectedPut,
      ]);
    });

    it.each([
      { name: '通信断', respond: () => Promise.reject(new TypeError('Failed to fetch')) },
      { name: '503', respond: json({ error: 'unavailable' }, 503) },
    ])('直前の取得が失敗したら($name)、再送も保存もしない', async ({ respond }) => {
      mockGet(respond);

      const message = getErrorMessage((await save()) as Error);

      expect(message).toMatch(/^サーバー/);
      expect(message).not.toContain('操作は完了している場合があります');
      expect(requests('GET')).toHaveLength(1);
      expect(requests('PUT')).toHaveLength(0);
    });

    it.each([
      { name: '空の本文', respond: text('') },
      { name: '壊れた JSON', respond: text('{"id": 1, "name":') },
      { name: 'null', respond: json(null) },
      { name: '空のオブジェクト', respond: json({}) },
    ])('直前の取得が 200 でも中身が無ければ($name)、保存しない', async ({ respond }) => {
      mockGet(respond);

      expect(getErrorMessage((await save()) as Error)).toBe(ERROR_MESSAGES.LATEST_UNAVAILABLE);
      expect(requests('PUT')).toHaveLength(0);
    });

    it('直前の取得で別の id が返ったら、保存しない', async () => {
      const other = { ...common, id: 2 };
      mockGet(json(Array.isArray(latestBody) ? [other] : other));

      expect(getErrorMessage((await save()) as Error)).toBe(
        Array.isArray(latestBody)
          ? ERROR_MESSAGES.VIEWER_NOT_FOUND
          : ERROR_MESSAGES.LATEST_UNAVAILABLE
      );
      expect(requests('PUT')).toHaveLength(0);
    });
  }
);

it('視聴者が一覧に居なければ、保存しない', async () => {
  vi.stubGlobal('fetch', fetchMock);
  mockGet(json([]));
  const queryClient = new QueryClient();
  const { result } = renderHook(() => useUpdateViewer(), {
    wrapper: ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children),
  });

  await act(async () => {
    await expect(
      result.current.mutateAsync({ id: ID, edited: { name: 'Alicia' } })
    ).rejects.toThrow(ERROR_MESSAGES.VIEWER_NOT_FOUND);
  });
  expect(requests('PUT')).toHaveLength(0);

  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

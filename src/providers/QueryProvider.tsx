'use client';

import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useEffect, useState } from 'react';
import { logUntranslatedError } from '@/utils/errorMessages';

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({ onError: logUntranslatedError }),
        mutationCache: new MutationCache({ onError: logUntranslatedError }),
        defaultOptions: {
          queries: {
            staleTime: 60000, // 60 seconds
            gcTime: 300000, // 5 minutes (formerly cacheTime)
            retry: 1,
            refetchOnWindowFocus: true,
          },
          mutations: {
            // 既定ではオフライン中の操作が保留され、画面上で取りやめた後でも回線が
            // 戻ると送信される(トークンの失効など)。保留せず、その場で失敗させる。
            networkMode: 'always',
          },
        },
      })
  );

  // 回線が戻ったら取り直す。ページを再読み込みすると入力中の内容や、一度しか出ない
  // 購読 URL(D-5)が消える。refetchOnReconnect では足りない: 既定では staleTime 内を
  // 取り直さず、オフラインで開いた画面では 'always' でも発火しない(Service Worker が
  // 返した古いデータが残る)。
  useEffect(() => {
    const refreshAll = () => void queryClient.invalidateQueries();
    window.addEventListener('online', refreshAll);
    return () => window.removeEventListener('online', refreshAll);
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

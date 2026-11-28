"use client";
import { Toast } from "@heroui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RouterProvider } from "react-aria-components";

/**
 * App-wide client pieces: the TanStack Query cache (no automatic retries; data reloads when the
 * tab is focused again), HeroUI links that navigate with the Next router, and the toast stack.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: true } } }));
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider navigate={(href) => router.push(href)}>
        {children}
        <Toast.Provider placement="bottom end" />
      </RouterProvider>
    </QueryClientProvider>
  );
}

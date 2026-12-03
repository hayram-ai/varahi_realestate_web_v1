import { createContext, useContext } from 'react';

export type RouterValue = {
  path: string;
  navigate: (to: string) => void;
};

export const RouterContext = createContext<RouterValue | null>(null);

export function useRouter() {
  const router = useContext(RouterContext);
  if (!router) throw new Error('useRouter must be used inside RouterProvider');
  return router;
}

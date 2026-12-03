import { useEffect, useMemo, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { RouterContext, type RouterValue, useRouter } from '@/lib/router-context';

function currentPath() {
  return window.location.hash.slice(1) || '/';
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const syncPath = () => setPath(currentPath());
    window.addEventListener('hashchange', syncPath);
    return () => window.removeEventListener('hashchange', syncPath);
  }, []);

  const value = useMemo<RouterValue>(
    () => ({
      path,
      navigate: (to) => {
        if (currentPath() !== to) {
          window.location.hash = to;
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      },
    }),
    [path],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, onClick, ...props }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === '_blank'
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  };

  return <a {...props} href={`#${to}`} onClick={handleClick} />;
}

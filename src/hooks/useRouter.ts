import { useState, useEffect, useCallback, createContext, useContext } from 'react';

export interface RouteState {
  pathname: string;
  search: string;
  hash: string;
}

interface RouterContextValue {
  route: RouteState;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  route: { pathname: '/', search: '', hash: '' },
  navigate: () => {},
});

function readLocation(): RouteState {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return {
    pathname: rawPath,
    search: window.location.search,
    hash: window.location.hash,
  };
}

export function useRouterProvider(): RouterContextValue {
  const [route, setRoute] = useState<RouteState>(readLocation);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route.hash) {
      const targetId = route.hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route.pathname, route.hash]);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (/^(https?:|mailto:|tel:)/.test(to)) {
      window.location.assign(to);
      return;
    }
    const url = new URL(to, window.location.origin);
    const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
    const nextUrl = `${normalizedPath}${url.search}${url.hash}`;
    const currentUrl = `${window.location.pathname.replace(/\/+$/, '') || '/'}${window.location.search}${window.location.hash}`;
    if (nextUrl === currentUrl) {
      if (url.hash) {
        const el = document.getElementById(url.hash.slice(1));
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    window.history.pushState({}, '', nextUrl);
    setRoute({
      pathname: normalizedPath,
      search: url.search,
      hash: url.hash,
    });
  }, []);

  return { route, navigate };
}

export { RouterContext };

export function useRouter() {
  return useContext(RouterContext);
}

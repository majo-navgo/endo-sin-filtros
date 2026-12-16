import { useEffect, useState } from 'react';
import { AboutEndoPage } from './components/AboutEndoPage';
import { BlogPage } from './components/BlogPage';
import { ConsultPrepPage } from './components/ConsultPrepPage';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { StoriesPage } from './components/StoriesPage';
import { PAGE_PATHS, PAGE_TITLES, type PageId } from './data/endoData';

interface RouteState {
  page: PageId;
  blogSlug: string | null;
}

const HASH_FALLBACKS: Record<string, PageId> = {
  inicio: 'inicio',
  'sobre-endo': 'sobre-endo',
  'que-es-la-endo': 'sobre-endo',
  historias: 'historias',
  blog: 'blog',
  'preparar-consulta': 'preparar-consulta',
};

function parseRouteFromLocation(): RouteState {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const rawHash = window.location.hash.replace('#', '');

  if (rawPath === '/' && rawHash && HASH_FALLBACKS[rawHash]) {
    return { page: HASH_FALLBACKS[rawHash], blogSlug: null };
  }

  if (rawPath === '/que-es-la-endo' || rawPath === '/sobre-endo') {
    return { page: 'sobre-endo', blogSlug: null };
  }
  if (rawPath === '/historias') {
    return { page: 'historias', blogSlug: null };
  }
  if (rawPath === '/blog') {
    return { page: 'blog', blogSlug: null };
  }
  if (rawPath.startsWith('/blog/')) {
    const slug = decodeURIComponent(rawPath.slice('/blog/'.length));
    return { page: 'blog', blogSlug: slug || null };
  }
  if (rawPath === '/preparar-consulta') {
    return { page: 'preparar-consulta', blogSlug: null };
  }

  return { page: 'inicio', blogSlug: null };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(parseRouteFromLocation);

  useEffect(() => {
    document.title = PAGE_TITLES[route.page];
  }, [route.page]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onPopState);
    };
  }, []);

  const handleNavigate = (page: PageId, blogSlug?: string | null) => {
    const targetPath =
      page === 'blog' && blogSlug ? `/blog/${encodeURIComponent(blogSlug)}` : PAGE_PATHS[page];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute({ page, blogSlug: page === 'blog' ? blogSlug ?? null : null });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF7] text-[#1B1915]">
      <Navbar currentPage={route.page} onNavigate={(page) => handleNavigate(page)} />

      <div className="flex-1">
        {route.page === 'inicio' && (
          <HomePage onNavigate={(page, slug) => handleNavigate(page, slug)} />
        )}
        {route.page === 'sobre-endo' && <AboutEndoPage onNavigate={(page) => handleNavigate(page)} />}
        {route.page === 'historias' && <StoriesPage onNavigate={(page) => handleNavigate(page)} />}
        {route.page === 'blog' && (
          <BlogPage
            initialSlug={route.blogSlug}
            onSelectSlug={(slug) => handleNavigate('blog', slug)}
            onNavigate={(page) => handleNavigate(page)}
          />
        )}
        {route.page === 'preparar-consulta' && <ConsultPrepPage />}
      </div>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}

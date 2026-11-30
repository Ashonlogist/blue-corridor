import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { StudentBanner } from '@/components/StudentBanner';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only-focusable fixed left-4 top-4 z-50 rounded-md bg-river px-3 py-2 text-white"
      >
        Skip to main content
      </a>
      <StudentBanner />
      <Header />
      <main id="main-content" tabIndex={-1} className="container-page min-h-[60vh] py-8 sm:py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

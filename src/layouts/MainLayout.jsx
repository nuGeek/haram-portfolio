import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Spotlight from '../components/Spotlight';

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen">
      <Spotlight />
      <Header />
      <main className="relative z-10 mx-auto w-full max-w-layout px-6 sm:px-10 lg:px-16 xl:px-24">
        <div
          className={`mx-auto ${
            pathname.includes('/tipps') || pathname.includes('case-study')
              ? 'max-w-3xl lg:max-w-4xl'
              : 'max-w-content'
          }`}
        >
          <Outlet />
        </div>
      </main>
      <div className="relative z-10 mx-auto w-full max-w-layout px-6 pb-12 sm:px-10 lg:px-16 xl:px-24">
        <div
          className={`mx-auto ${
            pathname.includes('/tipps') || pathname.includes('case-study')
              ? 'max-w-3xl lg:max-w-4xl'
              : 'max-w-content'
          }`}
        >
          <Footer />
        </div>
      </div>
    </div>
  );
}

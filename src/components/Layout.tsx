import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CompareModal } from './CompareModal';
import { CompareTray } from './CompareTray';
import { Footer } from './Footer';
import { Header } from './Header';
import { useCompare } from '../context/CompareContext';
import { initAnalytics, trackPageView } from '../utils/analytics';

function AnalyticsAndScrollManager() {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
    if (location.hash) {
      const targetId = location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.search, location.hash]);

  return null;
}

export function Layout({ children }: { children: ReactNode }) {
  const { compareApps, noticeMessage } = useCompare();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF7F2] text-[#24201B]">
      <AnalyticsAndScrollManager />
      <Header />

      <main className={`flex-1 ${compareApps.length > 0 ? 'pb-24' : ''}`}>{children}</main>

      <Footer />

      {noticeMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#24201B] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] shadow-lg"
        >
          {noticeMessage}
        </div>
      )}

      <CompareTray />
      <CompareModal />
    </div>
  );
}

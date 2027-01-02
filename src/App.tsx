import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CompareProvider } from './context/CompareContext';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { DiaryCatalogPage } from './pages/DiaryCatalogPage';
import { DiaryDetailPage } from './pages/DiaryDetailPage';
import { DiaryTipsPage } from './pages/DiaryTipsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PortalHomePage } from './pages/PortalHomePage';
import { PrivacyPage } from './pages/PrivacyPage';

export function App() {
  return (
    <BrowserRouter>
      <CompareProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<PortalHomePage />} />
            <Route path="/diary" element={<DiaryCatalogPage />} />
            <Route path="/diary/tips" element={<DiaryTipsPage />} />
            <Route path="/diary/methods" element={<Navigate to="/diary/tips" replace />} />
            <Route path="/diary/:id" element={<DiaryDetailPage />} />
            <Route path="/articles" element={<ArticlesListPage />} />
            <Route path="/articles/:slug" element={<ArticleDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </CompareProvider>
    </BrowserRouter>
  );
}

export default App;

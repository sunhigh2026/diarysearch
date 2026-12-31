import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CompareProvider } from './context/CompareContext';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { DiaryCatalogPage } from './pages/DiaryCatalogPage';
import { DiaryDetailPage } from './pages/DiaryDetailPage';
import { DiaryMethodsPage } from './pages/DiaryMethodsPage';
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
            <Route path="/diary/methods" element={<DiaryMethodsPage />} />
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

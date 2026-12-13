import '../styles/global.css';

import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router';

import { AuthProvider } from '@/features/auth/AuthProvider';
import ProtectedRoute from '@/features/auth/components/ProtectedRoute';
import ScrollToTop from '@/shared/components/layout/ScrollToTop';
import SiteFooter from '@/shared/components/layout/SiteFooter';
import SiteNavigation from '@/shared/components/layout/SiteNavigation';
import LoadingSpinner from '@/shared/components/ui/LoadingSpinner';
import { ToastProvider } from '@/shared/components/ui/ToastProvider';

const NewsPage = lazy(() => import('@/features/news/NewsPage'));
const StoryPage = lazy(() => import('@/features/news/StoryPage'));
const AboutPage = lazy(() => import('@/features/about/AboutPage'));
const SavedNewsPage = lazy(() => import('@/features/saved-news/SavedNewsPage'));
const NotFoundPage = lazy(() => import('@/features/not-found/NotFoundPage'));
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('@/features/auth/pages/RegisterPage'));

const App = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <ScrollToTop />
          <div className='app-shell'>
            <SiteNavigation />
            <main className='app-main'>
              <Suspense fallback={<LoadingSpinner label='Opening page' />}>
                <Routes>
                  <Route path='/' element={<NewsPage />} />
                  <Route path='/story' element={<StoryPage />} />
                  <Route path='/about' element={<AboutPage />} />
                  <Route
                    path='/favourites'
                    element={
                      <ProtectedRoute>
                        <SavedNewsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/register' element={<RegisterPage />} />
                  <Route path='*' element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </main>
            <SiteFooter />
          </div>
        </Router>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;

import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ScrollToTop from './components/common/ScrollToTop';
import Header from './components/layout/Header';
import AdminHeader from './components/layout/AdminHeader';
import Footer from './components/layout/Footer';
import Assistant from './components/assistant/Assistant';
import Home from './pages/Home';
import { DONATIONS_ENABLED } from './lib/api';

// Route-level code splitting: only the home page ships in the first bundle
const About            = lazy(() => import('./pages/About'));
const Programmes       = lazy(() => import('./pages/Programmes'));
const Gallery          = lazy(() => import('./pages/Gallery'));
const News             = lazy(() => import('./pages/News'));
const ArticleDetail    = lazy(() => import('./pages/ArticleDetail'));
const Donate           = lazy(() => import('./pages/Donate'));
const Resources        = lazy(() => import('./pages/Resources'));
const Contact          = lazy(() => import('./pages/Contact'));
const SignIn           = lazy(() => import('./pages/auth/SignIn'));
const ForgotPassword   = lazy(() => import('./pages/auth/ForgotPassword'));
const StudentDashboard = lazy(() => import('./pages/student/StudentDashboard'));
const AdminDashboard   = lazy(() => import('./pages/admin/AdminDashboard'));
const NotFound         = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center" role="status" aria-label="Loading">
    <div className="relative h-16 w-16">
      <div className="absolute inset-0 rounded-full border-[3px] border-primary/10 border-t-secondary-light animate-spin" />
      <img src="/brand/logo-dark-96.webp" alt="" className="absolute inset-[6px] animate-pulse" />
    </div>
  </div>
);

// Route guards
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <PageLoader />;
  if (!user) return <Navigate to="/signin" replace state={{ from: location }} />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
};

function AppRoutes() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const isAdmin = user?.role === 'admin';
  // Sign-in screens are full-screen: no site header or footer
  const bare = ['/signin', '/forgot-password'].includes(pathname);

  // Admins work inside the admin area until they sign out
  if (isAdmin && !pathname.startsWith('/admin')) return <Navigate to="/admin/dashboard" replace />;

  return (
    <>
      <ScrollToTop />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary focus:shadow-lift">
        Skip to content
      </a>
      <div className="flex flex-col min-h-screen">
        {!bare && (isAdmin ? <AdminHeader /> : <Header />)}
        <main id="main" className="flex-grow">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public */}
              <Route path="/"                element={<Home />} />
              <Route path="/about"           element={<About />} />
              <Route path="/programmes"      element={<Programmes />} />
              <Route path="/discipleship"    element={<Navigate to="/programmes#discipleship" replace />} />
              <Route path="/marketplace"     element={<Navigate to="/programmes#marketplace" replace />} />
              <Route path="/church-planting" element={<Navigate to="/programmes#church-planting" replace />} />
              <Route path="/gallery"         element={<Gallery />} />
              <Route path="/news"            element={<News />} />
              <Route path="/news/:slug"      element={<ArticleDetail />} />
              <Route path="/resources"       element={<Resources />} />
              <Route path="/contact"         element={<Contact />} />
              <Route path="/donate"          element={DONATIONS_ENABLED ? <Donate /> : <Navigate to="/" replace />} />

              {/* Auth */}
              <Route path="/signin"          element={<SignIn />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/admin/login"     element={<Navigate to="/signin" replace />} />
              <Route path="/login"           element={<Navigate to="/signin" replace />} />

              {/* Student portal */}
              <Route path="/dashboard" element={
                <ProtectedRoute allowedRoles={['student', 'admin']}>
                  <StudentDashboard />
                </ProtectedRoute>
              } />

              {/* Admin portal */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        {!isAdmin && !bare && <Footer />}
        {!isAdmin && <Assistant />}
      </div>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;

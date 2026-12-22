import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import './App.css';
import './style/root.css';
import { LandingPage } from './pages/landing.jsx';
import PrivacyPolicy from './pages/privacy.jsx';
import TermsOfService from './pages/terms.jsx';
import DeleteAccount from './pages/delete-account.jsx';
import ContactPage from './pages/contact.jsx';
import Loader from './Loader.jsx';

const BlogPage = React.lazy(() => import('./pages/blog.jsx'));
const PricingPage = React.lazy(() => import('./pages/pricing.jsx'));

function NotFound() {
  return (
    <div style={{ padding: '100px', textAlign: 'center', fontFamily: 'Inter' }}>
      <h1>404 - Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <a href="/">Go back home</a>
    </div>
  );
}

// Wrapper for Blog to handle URL params
function BlogWrapper() {
  const navigate = useNavigate();
  const { postId } = useParams();
  
  return (
    <BlogPage 
      view={postId ? 'blog-post' : 'blog'}
      selectedPostId={postId || null}
      onBack={() => navigate('/')}
      onNavigateToPost={(id) => navigate(`/blog/${id}`)}
      onNavigateToBlog={() => navigate('/blog')}
      onViewPricing={() => navigate('/pricing')}
      onViewContact={() => navigate('/contact')}
    />
  );
}

function AppContent() {
  const navigate = useNavigate();

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={
          <LandingPage 
            onViewPrivacy={() => navigate('/privacy')} 
            onViewTerms={() => navigate('/terms')}
            onViewBlog={() => navigate('/blog')} 
            onViewPricing={() => navigate('/pricing')}
            onViewContact={() => navigate('/contact')}
          />
        } />
        <Route path="/blog" element={<BlogWrapper />} />
        <Route path="/blog/:postId" element={<BlogWrapper />} />
        <Route path="/pricing" element={<PricingPage onBack={() => navigate('/')} />} />
        <Route path="/contact" element={<ContactPage onBack={() => navigate('/')} />} />
        <Route path="/privacy" element={<PrivacyPolicy onBack={() => navigate('/')} />} />
        <Route path="/terms" element={<TermsOfService onBack={() => navigate('/')} />} />
        <Route path="/delete-account" element={<DeleteAccount onBack={() => navigate('/')} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

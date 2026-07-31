import React, { useState, useEffect } from 'react';
import './App.css';
import './style/root.css';
import { LandingPage } from './pages/landing.jsx';
import PrivacyPolicy from './pages/privacy.jsx';
import BlogPage from './pages/blog.jsx';

function App() {
    const [view, setView] = useState('landing'); // 'landing', 'privacy', 'blog', or 'blog-post'
    const [selectedPostId, setSelectedPostId] = useState(null);

    // Sync state from URL query parameters on load & popstate (browser back/forward)
    useEffect(() => {
        const handleSyncFromUrl = () => {
            const params = new URLSearchParams(window.location.search);
            const page = params.get('page');
            const post = params.get('post');

            if (page === 'privacy') {
                setView('privacy');
                setSelectedPostId(null);
            } else if (page === 'blog') {
                if (post) {
                    setSelectedPostId(post);
                    setView('blog-post');
                } else {
                    setView('blog');
                    setSelectedPostId(null);
                }
            } else {
                setView('landing');
                setSelectedPostId(null);
            }
        };

        handleSyncFromUrl();
        window.addEventListener('popstate', handleSyncFromUrl);
        return () => window.removeEventListener('popstate', handleSyncFromUrl);
    }, []);

    // Helper to update state and URL query parameters
    const navigateTo = (newView, postId = null) => {
        setView(newView);
        setSelectedPostId(postId);

        const url = new URL(window.location.href);
        if (newView === 'landing') {
            url.searchParams.delete('page');
            url.searchParams.delete('post');
        } else {
            url.searchParams.set('page', newView === 'blog-post' ? 'blog' : newView);
            if (postId) {
                url.searchParams.set('post', postId);
            } else {
                url.searchParams.delete('post');
            }
        }
        window.history.pushState({}, '', url.pathname + url.search);
    };

    if (view === 'privacy') {
        return <PrivacyPolicy onBack={() => navigateTo('landing')} />;
    }

    if (view === 'blog' || view === 'blog-post') {
        return (
            <BlogPage 
                view={view}
                selectedPostId={selectedPostId}
                onBack={() => navigateTo('landing')}
                onNavigateToPost={(postId) => navigateTo('blog-post', postId)}
                onNavigateToBlog={() => navigateTo('blog')}
            />
        );
    }

    return (
        <LandingPage 
            onViewPrivacy={() => navigateTo('privacy')} 
            onViewBlog={() => navigateTo('blog')} 
        />
    );
}

export default App;

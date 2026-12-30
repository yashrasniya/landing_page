import React, { useState, useEffect } from 'react';
import PublicMenu from '../comonant/PublicMenu';
import { HAS_CONTACT } from '../contact';
import orvineLogo from "../assets/orvine_logo.svg";

// Posts live as one JSON file each in src/content/blog/. Newest first; `pinned` posts feed "Start here".
const BLOG_POSTS = Object.values(import.meta.glob("../content/blog/*.json", { eager: true, import: "default" }))
    .sort((x, y) => new Date(y.date) - new Date(x.date));


const CATEGORIES = ['All', 'Invoicing', 'Purchases', 'Inventory', 'Reports', 'Taxes', 'Girvi'];

const SITE_URL = 'https://invoice.orvine.in';

/* 'August 4, 2026' → '2026-08-04', for schema.org datePublished.
   Built from local date parts, not toISOString(), which shifts the day
   backwards for any timezone ahead of UTC. */
function toIsoDate(humanDate) {
    const parsed = new Date(humanDate);
    if (Number.isNaN(parsed.getTime())) return undefined;
    const pad = n => String(n).padStart(2, '0');
    return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}`;
}

export default function BlogPage({ view, selectedPostId, onBack, onNavigateToPost, onNavigateToBlog, onViewPricing, onViewContact }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view, selectedPostId]);

    const filteredPosts = BLOG_POSTS.filter(post => {
        const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              post.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const activePost = BLOG_POSTS.find(p => p.id === selectedPostId);

    // Posts with `href` are standalone static pages, outside the React router.
    const openPost = post => (post.href ? window.location.assign(post.href) : onNavigateToPost(post.id));
    useEffect(() => {
        if (activePost?.href) window.location.replace(activePost.href);
    }, [activePost]);

    return (
        <>
{activePost ? (
                <>
                    <title>{activePost.metaTitle || `${activePost.title} | Orvine Invoice`}</title>
                    <meta name="description" content={activePost.metaDescription || activePost.subtitle} />
                    {activePost.keywords && <meta name="keywords" content={activePost.keywords} />}
                    <link rel="canonical" href={`${SITE_URL}/blog/${activePost.id}`} />
                    <meta property="og:type" content="article" />
                    <meta property="og:title" content={activePost.metaTitle || activePost.title} />
                    <meta property="og:description" content={activePost.metaDescription || activePost.subtitle} />
                    <meta property="og:url" content={`${SITE_URL}/blog/${activePost.id}`} />
                    <meta name="twitter:card" content="summary_large_image" />
                    <meta name="twitter:title" content={activePost.metaTitle || activePost.title} />
                    <meta name="twitter:description" content={activePost.metaDescription || activePost.subtitle} />
                    <script type="application/ld+json">
                        {JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'BlogPosting',
                            headline: activePost.title,
                            description: activePost.metaDescription || activePost.subtitle,
                            author: { '@type': 'Person', name: activePost.author },
                            publisher: {
                                '@type': 'Organization',
                                name: 'Orvine Invoice',
                                url: SITE_URL,
                            },
                            datePublished: toIsoDate(activePost.date),
                            articleSection: activePost.category,
                            mainEntityOfPage: {
                                '@type': 'WebPage',
                                '@id': `${SITE_URL}/blog/${activePost.id}`,
                            },
                        })}
                    </script>
                </>
            ) : (
                <>
                    <title>Billing, GST & Inventory Guides for Small Businesses | Orvine Invoice</title>
                    <meta name="description" content="Practical guides on invoicing, purchase records, GST compliance, inventory and sales reporting for growing Indian businesses." />
                    <link rel="canonical" href={`${SITE_URL}/blog/`} />
                    <meta property="og:type" content="website" />
                    <meta property="og:title" content="Orvine Business Hub — Billing & GST Guides" />
                    <meta property="og:url" content={`${SITE_URL}/blog/`} />
                </>
            )}
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            
            {/* ── Google Fonts ── */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

            <style>{`
                  @media (max-width: 960px) {
                    .blog-nav { display: none !important; }
                    header { padding: 0 14px !important; }
                    .header-logo-text { font-size: 15px !important; white-space: nowrap; }
                    .header-cta { padding: 8px 10px !important; font-size: 13px !important; white-space: nowrap; }
                  }
                  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                  @keyframes modalSlideIn { from { opacity: 0; transform: scale(0.95) translateY(12px); } to { opacity: 1; transform: scale(1) translateY(0); } }
                  @keyframes checkmarkPop { 0% { transform: scale(0); opacity: 0; } 50% { transform: scale(1.2); } 100% { transform: scale(1); opacity: 1; } }
                  .blog-card { transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease; cursor: pointer; }
                  .blog-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(79,70,229,0.08); }
            `}</style>

            {/* ─────────────── HEADER ─────────────── */}
            <header style={{
                position: 'sticky', top: 0, left: 0, right: 0, zIndex: 100,
                padding: '0 24px',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 1px 24px rgba(0,0,0,0.04)',
                borderBottom: '1px solid #f1f5f9',
            }}>
                <div style={{
                    maxWidth: '1100px', margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    height: '68px',
                }}>
                    {/* Logo */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={onBack}>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '10px',
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                        }}>
                            <img src={orvineLogo} style={{ width: '90%', height: '90%', objectFit: 'contain' }} alt="" />
                        </div>
                        <span className="header-logo-text" style={{
                            fontSize: '20px', fontWeight: 800,
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            letterSpacing: '-0.5px',
                        }}> <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine Invoice</span></span>
                    </div>

                    {/* Nav Links */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {view === 'blog-post' && (
                            <button className="blog-nav" onClick={onNavigateToBlog} style={{
                                fontSize: '14px', fontWeight: 600, color: '#64748b',
                                background: 'transparent', border: 'none', cursor: 'pointer',
                                padding: '8px 14px', borderRadius: '8px',
                                transition: 'background 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >All Articles</button>
                        )}
                        <button className="blog-nav" onClick={onBack} style={{
                            fontSize: '14px', fontWeight: 600, color: '#64748b',
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            padding: '8px 14px', borderRadius: '8px',
                            transition: 'background 0.2s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >Back to Home</button>
                        <button className="header-cta" data-umami-event="signup-click" onClick={() => window.location.href = 'https://invoice.orvine.in/app/signup'} style={{
                            fontSize: '14px', fontWeight: 700, color: 'white',
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            border: 'none', cursor: 'pointer',
                            padding: '9px 20px', borderRadius: '10px',
                            boxShadow: '0 4px 14px rgba(79,70,229,0.35)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(79,70,229,0.45)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,70,229,0.35)'; }}
                        >Get Started →</button>
                        <PublicMenu items={[
                            { label: 'Pricing', onClick: onViewPricing },
                            { label: 'Blog', onClick: onNavigateToBlog },
                            { label: 'Home', onClick: onBack },
                            ...(HAS_CONTACT ? [{ label: 'Contact', onClick: onViewContact }] : []),
                            { label: 'Log In', onClick: () => { window.location.href = 'https://invoice.orvine.in/app/login'; } },
                        ]} />
                    </div>
                </div>
            </header>

            {/* ─────────────── MAIN CONTENT ─────────────── */}
            <main style={{ flex: 1, padding: '60px 24px', maxWidth: '1100px', width: '100%', margin: '0 auto', boxSizing: 'border-box' }}>
                {view === 'blog' ? (
                    /* ─── BLOG HOME VIEW ─── */
                    <div style={{ animation: 'fadeIn 0.4s ease-out' }}>
                        {/* Hero Header */}
                        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
                            <div style={{ display: 'inline-block', background: '#eef2ff', borderRadius: '99px', padding: '6px 18px', marginBottom: '20px' }}>
                                <span style={{ fontSize: '13px', fontWeight: 700, color: '#4f46e5', letterSpacing: '0.05em' }}>JOURNAL & GUIDES</span>
                            </div>
                            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 900, color: '#0f172a', letterSpacing: '-1.5px', marginBottom: '16px' }}>
                                Orvine Business Hub
                            </h1>
                            <p style={{ fontSize: '18px', color: '#64748b', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
                                Helpful tutorials, advice on managing billing, optimizing inventory levels, and staying compliant.
                            </p>
                        </div>

                        {/* Start here: first three guides, shown only when nothing is filtered */}
                        {selectedCategory === 'All' && !searchQuery && (
                            <section aria-label="Start here" style={{ marginBottom: '48px' }}>
                                <h2 style={{ fontSize: '14px', fontWeight: 800, color: '#4f46e5', letterSpacing: '0.08em', margin: '0 0 16px' }}>START HERE</h2>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                                    {BLOG_POSTS.filter(p => p.pinned).slice(0, 3).map(post => (
                                        <button key={post.id} onClick={() => openPost(post)} style={{
                                            textAlign: 'left', cursor: 'pointer', background: 'white',
                                            border: '1px solid #e2e8f0', borderLeft: `4px solid ${post.accent}`,
                                            borderRadius: '14px', padding: '18px 20px', fontFamily: 'inherit',
                                        }}>
                                            <span style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: post.accent, marginBottom: '6px' }}>{post.category.toUpperCase()}</span>
                                            <span style={{ display: 'block', fontSize: '16px', fontWeight: 700, color: '#0f172a', lineHeight: 1.4 }}>{post.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Search and Filters */}
                        <div style={{
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                            flexWrap: 'wrap', gap: '20px', marginBottom: '40px',
                            borderBottom: '1px solid #e2e8f0', paddingBottom: '24px',
                        }}>
                            {/* Tags */}
                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {CATEGORIES.map(cat => {
                                    const isActive = cat === selectedCategory;
                                    return (
                                        <button 
                                            key={cat}
                                            onClick={() => setSelectedCategory(cat)}
                                            style={{
                                                padding: '8px 18px', borderRadius: '99px', fontSize: '14px', fontWeight: 600,
                                                cursor: 'pointer',
                                                background: isActive ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : 'white',
                                                color: isActive ? 'white' : '#64748b',
                                                boxShadow: isActive ? '0 4px 12px rgba(79,70,229,0.2)' : '0 1px 3px rgba(0,0,0,0.02)',
                                                border: isActive ? 'none' : '1px solid #e2e8f0',
                                                transition: 'all 0.2s',
                                            }}
                                        >{cat}</button>
                                    );
                                })}
                            </div>

                            {/* Search bar */}
                            <div style={{ position: 'relative', width: '100%', maxWidth: '320px' }}>
                                <input 
                                    type="text"
                                    placeholder="Search articles..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    style={{
                                        width: '100%', padding: '10px 16px 10px 40px',
                                        borderRadius: '12px', border: '1px solid #e2e8f0',
                                        fontSize: '14px', outline: 'none', background: 'white',
                                        transition: 'border-color 0.2s, box-shadow 0.2s',
                                        boxSizing: 'border-box',
                                    }}
                                    onFocus={e => {
                                        e.currentTarget.style.borderColor = '#4f46e5';
                                        e.currentTarget.style.boxShadow = '0 0 0 3px rgba(79,70,229,0.06)';
                                    }}
                                    onBlur={e => {
                                        e.currentTarget.style.borderColor = '#e2e8f0';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                />
                                <svg style={{ position: 'absolute', left: '14px', top: '12px' }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path d="M7 13a6 6 0 100-12 6 6 0 000 12zM15 15l-3.35-3.35" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>

                        {/* Article Grid */}
                        {filteredPosts.length > 0 ? (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '32px' }}>
                                {filteredPosts.map(post => (
                                    <article 
                                        key={post.id}
                                        className="blog-card"
                                        onClick={() => openPost(post)}
                                        style={{
                                            background: 'white', borderRadius: '20px',
                                            border: '1px solid #f1f5f9', overflow: 'hidden',
                                            display: 'flex', flexDirection: 'column',
                                        }}
                                    >
                                        {/* Card Header Gradient */}
                                        <div style={{
                                            height: '140px',
                                            background: `linear-gradient(135deg, ${post.accent}20, ${post.accent}40)`,
                                            borderBottom: '1px solid #f1f5f9',
                                            display: 'flex', alignItems: 'center', padding: '0 28px',
                                            position: 'relative', overflow: 'hidden',
                                        }}>
                                            <div style={{
                                                position: 'absolute', top: '-10px', right: '-10px',
                                                width: '120px', height: '120px', borderRadius: '50%',
                                                background: post.accent, opacity: 0.05,
                                            }} />
                                            <span style={{
                                                background: 'white', color: post.accent,
                                                padding: '6px 14px', borderRadius: '99px',
                                                fontSize: '12px', fontWeight: 700, letterSpacing: '0.05em',
                                                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                                            }}>{post.category}</span>
                                        </div>

                                        {/* Card Content */}
                                        <div style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                            <div style={{ display: 'flex', gap: '12px', fontSize: '13px', color: '#94a3b8', marginBottom: '12px', fontWeight: 500 }}>
                                                <span>{post.date}</span>
                                                <span>•</span>
                                                <span>{post.readTime}</span>
                                            </div>
                                            <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0f172a', lineHeight: 1.4, marginBottom: '10px' }}>
                                                <a href={post.href || `/blog/${post.id}`} onClick={e => e.preventDefault()} style={{ color: 'inherit', textDecoration: 'none' }}>{post.title}</a>
                                            </h3>
                                            <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '24px', flex: 1 }}>
                                                {post.subtitle}
                                            </p>
                                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
                                                <span style={{ fontSize: '13px', color: '#475569', fontWeight: 600 }}>By {post.author}</span>
                                                <span style={{ fontSize: '14px', color: '#4f46e5', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    Read Post
                                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                        <path d="M2 6h8M6 2l4 4-4 4" stroke="#4f46e5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </span>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div style={{ textAlign: 'center', padding: '80px 24px', background: 'white', borderRadius: '24px', border: '1px solid #e2e8f0' }}>
                                <span style={{ fontSize: '40px' }}>🔍</span>
                                <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1e293b', marginTop: '16px', marginBottom: '8px' }}>No posts found</h3>
                                <p style={{ color: '#64748b', margin: 0 }}>Try clearing your filters or typing another search term.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    /* ─── BLOG POST DETAILED VIEW ─── */
                    activePost && (
                        <div style={{ animation: 'fadeIn 0.4s ease-out', maxWidth: '760px', margin: '0 auto' }}>
                            {/* Back link */}
                            <button onClick={onNavigateToBlog} style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                border: 'none', background: 'transparent', cursor: 'pointer',
                                padding: '8px 12px', borderRadius: '8px', fontSize: '14px',
                                color: '#64748b', fontWeight: 600, marginBottom: '32px',
                                transition: 'background 0.2s, color 0.2s',
                            }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#eef2ff'; e.currentTarget.style.color = '#4f46e5'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}
                            >
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <path d="M13 7H1M7 13L1 7l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Back to Hub
                            </button>

                            {/* Category Badge */}
                            <div style={{ display: 'inline-block', background: activePost.accentLight, borderRadius: '99px', padding: '6px 16px', marginBottom: '16px' }}>
                                <span style={{ fontSize: '13px', fontWeight: 700, color: activePost.accent, letterSpacing: '0.05em' }}>{activePost.category.toUpperCase()}</span>
                            </div>

                            {/* Title & Metadata */}
                            <h1 style={{ fontSize: 'clamp(32px, 6vw, 48px)', fontWeight: 900, color: '#0f172a', lineHeight: 1.15, letterSpacing: '-1.5px', marginBottom: '18px' }}>
                                {activePost.title}
                            </h1>
                            <p style={{ fontSize: 'clamp(18px, 3vw, 22px)', color: '#475569', lineHeight: 1.5, marginBottom: '32px', fontWeight: 500 }}>
                                {activePost.subtitle}
                            </p>

                            {/* Author Details Block */}
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '16px',
                                borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0',
                                padding: '16px 0', marginBottom: '40px',
                            }}>
                                <div style={{
                                    width: '42px', height: '42px', borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontWeight: 700, fontSize: '16px',
                                }}>
                                    {activePost.author.charAt(0)}
                                </div>
                                <div>
                                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#1e293b' }}>{activePost.author}</div>
                                    <div style={{ fontSize: '13px', color: '#94a3b8' }}>Published on {activePost.date} • {activePost.readTime}</div>
                                </div>
                            </div>

                            {/* Article Body */}
                            <article style={{ fontSize: '18px', color: '#334155', lineHeight: 1.85 }}>
                                {activePost.content.map((block, idx) => {
                                    if (block.type === 'paragraph') {
                                        return <p key={idx} style={{ marginBottom: '28px' }}>{block.text}</p>;
                                    }
                                    if (block.type === 'heading') {
                                        return <h2 key={idx} style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', marginTop: '48px', marginBottom: '16px', letterSpacing: '-0.5px' }}>{block.text}</h2>;
                                    }
                                    if (block.type === 'image') {
                                        return (
                                            <figure key={idx} style={{ margin: '32px 0 40px' }}>
                                                <a href={block.src} target="_blank" rel="noreferrer">
                                                    <img src={block.src} alt={block.alt} loading="lazy" style={{ width: '100%', display: 'block', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                                                </a>
                                                {block.caption && (
                                                    <figcaption style={{ marginTop: '10px', fontSize: '14px', color: '#64748b', textAlign: 'center', lineHeight: 1.5 }}>{block.caption}</figcaption>
                                                )}
                                            </figure>
                                        );
                                    }
                                    if (block.type === 'blockquote') {
                                        return (
                                            <blockquote key={idx} style={{
                                                margin: '36px 0', padding: '12px 24px',
                                                borderLeft: `4px solid ${activePost.accent}`,
                                                background: activePost.accentLight,
                                                borderRadius: '0 12px 12px 0',
                                                fontSize: '18px', fontStyle: 'italic', fontWeight: 500, color: '#1e293b',
                                            }}>
                                                {block.text}
                                            </blockquote>
                                        );
                                    }
                                    return null;
                                })}
                            </article>
                        </div>
                    )
                )}

                {/* ─────────────── CTA BANNER ─────────────── */}
                <section style={{
                    marginTop: '80px',
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                    padding: '60px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                }}>
                    <div style={{
                        position: 'absolute', top: '-60px', left: '-60px', width: '200px', height: '200px',
                        borderRadius: '50%', background: 'rgba(79,70,229,0.05)', pointerEvents: 'none',
                    }} />
                    <div style={{
                        position: 'absolute', bottom: '-80px', right: '-80px', width: '250px', height: '250px',
                        borderRadius: '50%', background: 'rgba(124,58,237,0.05)', pointerEvents: 'none',
                    }} />
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <h2 style={{ fontSize: 'clamp(22px, 4vw, 32px)', fontWeight: 800, color: 'white', marginBottom: '12px', letterSpacing: '-0.5px' }}>
                            Ready to automate your invoices?
                        </h2>
                        <p style={{ fontSize: '16px', color: '#94a3b8', marginBottom: '28px', maxWidth: '440px', margin: '0 auto 28px', lineHeight: 1.6 }}>
                            Create a free Orvine Invoice account and make your first invoice today.
                        </p>
                        <button data-umami-event="signup-click" onClick={() => window.location.href = 'https://invoice.orvine.in/app/signup'} style={{
                            padding: '14px 32px', fontSize: '15px', fontWeight: 800,
                            color: 'white', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', border: 'none', borderRadius: '12px',
                            cursor: 'pointer', boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(79,70,229,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,70,229,0.3)'; }}
                        >
                            Create free account
                        </button>
                    </div>
                </section>
            </main>

            {/* ─────────────── FOOTER ─────────────── */}
            <footer style={{
                background: '#0f172a', color: '#94a3b8',
                padding: '48px 24px', borderTop: '1px solid #1e293b',
            }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={onBack}>
                        <div style={{
                            width: '32px', height: '32px', borderRadius: '8px',
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                            <img src={orvineLogo} style={{ width: '90%', height: '90%', objectFit: 'contain' }} alt="" />
                        </div>
                        <span style={{ fontWeight: 700, color: 'white', fontSize: '16px' }}> <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine Invoice</span></span>
                    </div>
                    <p style={{ fontSize: '13px', margin: 0 }}>© {new Date().getFullYear()} <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine Invoice</span>. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <span onClick={onBack} style={{ fontSize: '13px', cursor: 'pointer', transition: 'color 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'white'}
                            onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                        >Home</span>
                        <span onClick={onNavigateToBlog} style={{ fontSize: '13px', cursor: 'pointer', transition: 'color 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.color = 'white'}
                            onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                        >Blog Hub</span>
                    </div>
                </div>
            </footer>

        </div>
        </>
    );
}
import React, { useState, useEffect } from 'react';
import orvineLogo from "../assets/orvine_logo.svg";

const BLOG_POSTS = [
    {
        id: 'invoicing-best-practices',
        title: '5 Invoicing Best Practices to Get Paid Faster',
        subtitle: 'Streamline your cash flow and keep your clients happy with these simple billing standards.',
        author: 'Yash Rasniya',
        date: 'July 12, 2026',
        category: 'Invoicing',
        readTime: '5 min read',
        accent: '#4f46e5',
        accentLight: '#eef2ff',
        content: [
            { type: 'paragraph', text: "Invoicing is more than just a request for payment. It's a critical touchpoint in your customer's journey and the lifeblood of your cash flow. Yet, many small businesses struggle with delayed payments simply due to formatting, timing, or lack of clarity." },
            { type: 'heading', text: '1. Be Clear and Detailed' },
            { type: 'paragraph', text: 'Ambiguity is the number one cause of payment delays. Ensure your invoice lists every line item clearly, with descriptions, quantities, and individual prices. Instead of writing "consulting services," specify "Frontend Dev Consulting - 10 hours at ₹1,500/hr."' },
            { type: 'heading', text: '2. Set Explicit Payment Terms' },
            { type: 'paragraph', text: 'Avoid vague phrases like "payable upon receipt." Instead, set a clear net-due duration (e.g., "Net 15" or "Due by August 1, 2026"). Providing clear deadlines leaves no room for assumptions.' },
            { type: 'heading', text: '3. Automate Your Invoicing Process' },
            { type: 'paragraph', text: 'Sending invoices manually takes time and introduces errors. Using a tool like Invoice Orvine allows you to generate bills from templates in seconds, auto-fill customer details, and track which invoices are pending or paid.' },
            { type: 'blockquote', text: 'Automation is not just about speed; it\'s about eliminating the human errors that cause invoices to get sent back.' },
            { type: 'heading', text: '4. Offer Multiple Payment Methods' },
            { type: 'paragraph', text: 'Make it as easy as possible for your customer to pay you. Offer options like bank transfers, UPI, credit cards, or digital wallets. The fewer steps required to pay, the faster the funds will arrive in your account.' },
            { type: 'heading', text: '5. Follow Up Politely but Promptly' },
            { type: 'paragraph', text: 'Don\'t feel guilty about asking for money you\'ve earned. Set up a gentle reminder schedule (e.g., 3 days before due, on the due date, and 7 days past due). Politeness goes a long way in maintaining great relationships while securing your revenue.' }
        ]
    },
    {
        id: 'inventory-management-guide',
        title: 'How to Keep Your Inventory Clean and Accurate',
        subtitle: 'Avoid stockouts and overstocking by applying these proven inventory management strategies.',
        author: 'Orvine Operations',
        date: 'June 28, 2026',
        category: 'Inventory',
        readTime: '7 min read',
        accent: '#0891b2',
        accentLight: '#ecfeff',
        content: [
            { type: 'paragraph', text: "Inventory is one of a business’s most valuable assets. But poor stock management can quickly tie up your capital, lead to wasted products, or cause missed sales opportunities. Knowing exactly what you have in stock at any given moment is critical for efficient business growth." },
            { type: 'heading', text: '1. Implement a First-In, First-Out (FIFO) System' },
            { type: 'paragraph', text: 'If you sell physical goods, FIFO is essential. It ensures that older stock is sold before newer stock, which is especially important for perishable items or products that can degrade over time. It keeps your inventory fresh and reduces waste.' },
            { type: 'heading', text: '2. Conduct Regular Audits' },
            { type: 'paragraph', text: 'Even with the best inventory software, physical counts are necessary. Schedule regular audits—whether it\'s a full annual inventory count or weekly "cycle counting" of specific high-value items—to identify discrepancies early.' },
            { type: 'heading', text: '3. Track Supplier Performance' },
            { type: 'paragraph', text: 'An unreliable supplier can ruin your inventory planning. Track metrics like order lead times, shipping accuracy, and item quality. Maintain relationships with backup suppliers so you are never left empty-handed.' },
            { type: 'blockquote', text: 'Maintaining a clean inventory is about balancing the cost of storing items with the risk of running out when demand spikes.' },
            { type: 'heading', text: '4. Integrate Billing and Stock Tracking' },
            { type: 'paragraph', text: 'When you generate an invoice, your stock counts should update automatically. Linking your billing software with your product catalog ensures real-time accuracy and prevents you from selling items that are out of stock.' }
        ]
    },
    {
        id: 'gst-compliance-basics',
        title: 'Demystifying GST Compliance & Tax Invoicing',
        subtitle: 'A simple guide to understanding GST tax rules, sales registers, and invoice requirements.',
        author: 'Ravi Sharma, CA',
        date: 'May 15, 2026',
        category: 'Taxes',
        readTime: '6 min read',
        accent: '#059669',
        accentLight: '#ecfdf5',
        content: [
            { type: 'paragraph', text: "Tax compliance is often a source of anxiety for business owners. With GST regulations updating regularly, ensuring that your invoices are compliant is vital to avoid penalties and ensure your customers can claim Input Tax Credit (ITC)." },
            { type: 'heading', text: '1. What Makes a Tax Invoice Compliant?' },
            { type: 'paragraph', text: 'A valid GST tax invoice must include specific details. These include: name, address, and GSTIN of both the supplier and recipient, a unique consecutive invoice number, the date of issue, HSN codes for goods or SAC codes for services, and a detailed tax breakdown (CGST, SGST, IGST).' },
            { type: 'heading', text: '2. The Importance of HSN/SAC Codes' },
            { type: 'paragraph', text: 'HSN (Harmonized System of Nomenclature) and SAC (Services Accounting Code) classify goods and services for tax purposes. Listing correct codes is mandatory and ensures that the appropriate tax rate is applied automatically.' },
            { type: 'heading', text: '3. Maintain Organized Sales and Purchase Registers' },
            { type: 'paragraph', text: 'Your sales and purchase registers record all transactions. Keep them updated monthly. Having organized registers makes it simple to file GSTR-1 and GSTR-3B filings, and simplifies reconciliation during tax audits.' },
            { type: 'blockquote', text: 'Compliance isn\'t a chore if you build it directly into your daily sales workflow. Let your invoicing software handle the tax logic.' },
            { type: 'heading', text: '4. Automate Tax Calculations' },
            { type: 'paragraph', text: 'Calculating taxes manually is prone to rounding errors and mistakes. Good invoicing software handles CGST/SGST/IGST divisions based on state tax rules, ensuring every invoice is error-free and legally compliant.' }
        ]
    }
];

const CATEGORIES = ['All', 'Invoicing', 'Inventory', 'Taxes'];

export default function BlogPage({ view, selectedPostId, onBack, onNavigateToPost, onNavigateToBlog }) {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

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

    return (
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: '#f8fafc', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            
            {/* ── Google Fonts ── */}
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

            <style>{`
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
                        <span style={{
                            fontSize: '20px', fontWeight: 800,
                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            letterSpacing: '-0.5px',
                        }}> <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Invoice Orvine</span></span>
                    </div>

                    {/* Nav Links */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {view === 'blog-post' && (
                            <button onClick={onNavigateToBlog} style={{
                                fontSize: '14px', fontWeight: 600, color: '#64748b',
                                background: 'transparent', border: 'none', cursor: 'pointer',
                                padding: '8px 14px', borderRadius: '8px',
                                transition: 'background 0.2s',
                            }}
                                onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                            >All Articles</button>
                        )}
                        <button onClick={onBack} style={{
                            fontSize: '14px', fontWeight: 600, color: '#64748b',
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            padding: '8px 14px', borderRadius: '8px',
                            transition: 'background 0.2s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >Back to Home</button>
                        <button onClick={() => window.location.href = 'https://invoice.orvine.in/SignUp'} style={{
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
                                        onClick={() => onNavigateToPost(post.id)}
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
                                                {post.title}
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
                            Join the Invoice Orvine waitlist today to access premium templates, live sales registers, and automated stock checks.
                        </p>
                        <button onClick={() => window.location.href = 'https://invoice.orvine.in/SignUp'} style={{
                            padding: '14px 32px', fontSize: '15px', fontWeight: 800,
                            color: 'white', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', border: 'none', borderRadius: '12px',
                            cursor: 'pointer', boxShadow: '0 4px 14px rgba(79,70,229,0.3)',
                            transition: 'transform 0.2s, box-shadow 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(79,70,229,0.4)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,70,229,0.3)'; }}
                        >
                            Request Early Access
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
                        <span style={{ fontWeight: 700, color: 'white', fontSize: '16px' }}> <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Invoice Orvine</span></span>
                    </div>
                    <p style={{ fontSize: '13px', margin: 0 }}>© {new Date().getFullYear()} Invoice <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine</span>. All rights reserved.</p>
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

            {/* ─────────────── WAITLIST MODAL ─────────────── */}
            {isWaitlistOpen && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '16px',
                }}>
                    <div 
                        onClick={() => {
                            setIsWaitlistOpen(false);
                            setSubmitted(false);
                            setEmail('');
                            setError('');
                        }}
                        style={{
                            position: 'absolute', inset: 0,
                            background: 'rgba(15, 23, 42, 0.4)',
                            backdropFilter: 'blur(12px)',
                            animation: 'fadeIn 0.25s ease-out',
                        }} 
                    />

                    <div style={{
                        position: 'relative', zIndex: 1001,
                        background: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid rgba(255, 255, 255, 0.8)',
                        borderRadius: '24px',
                        boxShadow: '0 24px 64px rgba(15, 23, 42, 0.15)',
                        width: '100%',
                        maxWidth: '480px',
                        padding: '40px 32px',
                        textAlign: 'center',
                        animation: 'modalSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}>
                        <button 
                            onClick={() => {
                                setIsWaitlistOpen(false);
                                setSubmitted(false);
                                setEmail('');
                                setError('');
                            }}
                            style={{
                                position: 'absolute', top: '20px', right: '20px',
                                background: '#f1f5f9', border: 'none', borderRadius: '50%',
                                width: '32px', height: '32px', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                                cursor: 'pointer', transition: 'background 0.2s',
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = '#e2e8f0'}
                            onMouseLeave={e => e.currentTarget.style.background = '#f1f5f9'}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M1 1l12 12M13 1L1 13" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                        </button>

                        {!submitted ? (
                            <>
                                <div style={{
                                    width: '56px', height: '56px', borderRadius: '16px',
                                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 24px',
                                    boxShadow: '0 8px 20px rgba(79,70,229,0.25)',
                                }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                                    Join the Waitlist
                                </h3>
                                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '28px' }}>
                                    Invoice Orvine is currently in private beta. Be the first to know when we open slots for new businesses!
                                </p>
                                <form onSubmit={(e) => {
                                    e.preventDefault();
                                    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                                        setError('Please enter a valid email address');
                                        return;
                                    }
                                    setError('');
                                    setSubmitted(true);
                                }}>
                                    <div style={{ position: 'relative', marginBottom: '16px' }}>
                                        <input 
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (error) setError('');
                                            }}
                                            placeholder="Enter your email address"
                                            style={{
                                                width: '100%',
                                                padding: '14px 16px',
                                                borderRadius: '12px',
                                                border: error ? '2px solid #ef4444' : '1px solid #cbd5e1',
                                                fontSize: '15px',
                                                outline: 'none',
                                                background: 'white',
                                                boxSizing: 'border-box',
                                                transition: 'border-color 0.2s, box-shadow 0.2s',
                                            }}
                                            onFocus={e => {
                                                if (!error) {
                                                    e.currentTarget.style.borderColor = '#4f46e5';
                                                    e.currentTarget.style.boxShadow = '0 0 0 4px rgba(79,70,229,0.1)';
                                                }
                                            }}
                                            onBlur={e => {
                                                if (!error) {
                                                    e.currentTarget.style.borderColor = '#cbd5e1';
                                                    e.currentTarget.style.boxShadow = 'none';
                                                }
                                            }}
                                        />
                                    </div>
                                    {error && (
                                        <div style={{ color: '#ef4444', fontSize: '13px', fontWeight: 500, textAlign: 'left', marginBottom: '16px', paddingLeft: '4px' }}>
                                            {error}
                                        </div>
                                    )}
                                    <button 
                                        type="submit"
                                        style={{
                                            width: '100%',
                                            padding: '14px',
                                            borderRadius: '12px',
                                            border: 'none',
                                            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                            color: 'white',
                                            fontWeight: 700,
                                            fontSize: '15px',
                                            cursor: 'pointer',
                                            boxShadow: '0 4px 14px rgba(79,70,229,0.25)',
                                            transition: 'transform 0.2s, box-shadow 0.2s',
                                        }}
                                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(79,70,229,0.35)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,70,229,0.25)'; }}
                                    >
                                        Get Early Access →
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div style={{ padding: '16px 0 8px' }}>
                                <div style={{
                                    width: '64px', height: '64px', borderRadius: '50%',
                                    background: '#ecfdf5',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    margin: '0 auto 24px',
                                    animation: 'checkmarkPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards',
                                }}>
                                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                                        <path d="M6 14l6 6 10-10" stroke="#10b981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                                    You're on the list!
                                </h3>
                                <p style={{ fontSize: '15px', color: '#64748b', lineHeight: 1.6, marginBottom: '24px' }}>
                                    Thank you for your interest! We've saved <strong style={{ color: '#0f172a' }}>{email}</strong>. We'll send you an invitation as soon as a slot opens up.
                                </p>
                                <button 
                                    onClick={() => {
                                        setIsWaitlistOpen(false);
                                        setSubmitted(false);
                                        setEmail('');
                                        setError('');
                                    }}
                                    style={{
                                        padding: '10px 24px',
                                        borderRadius: '10px',
                                        border: '1px solid #cbd5e1',
                                        background: 'white',
                                        color: '#475569',
                                        fontWeight: 600,
                                        fontSize: '14px',
                                        cursor: 'pointer',
                                        transition: 'background 0.2s',
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'white'}
                                >
                                    Close Window
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

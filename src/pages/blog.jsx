import React, { useState, useEffect } from 'react';
import orvineLogo from "../assets/orvine_logo.svg";

const BLOG_POSTS = [
    {
        id: 'send-invoices-on-whatsapp',
        title: 'How to Send Invoices on WhatsApp Without Losing Track of Them',
        subtitle: 'WhatsApp is where your customers already reply. Here is how to bill through it without turning your chat list into an accounts department.',
        metaTitle: 'How to Send Invoices on WhatsApp | Invoice Orvine',
        metaDescription: 'A practical guide to sending invoices on WhatsApp: what to send, how to keep a record of every bill, and how to follow up on payments without chasing chat threads.',
        keywords: 'send invoice on whatsapp, whatsapp invoice, whatsapp business invoicing, share invoice pdf whatsapp',
        author: 'Yash Rasniya',
        date: 'August 4, 2026',
        category: 'Invoicing',
        readTime: '6 min read',
        accent: '#7c3aed',
        accentLight: '#f5f3ff',
        content: [
            { type: 'paragraph', text: "Email invoices get buried. WhatsApp messages get read. For most small businesses in India, that single difference is why a bill sent over WhatsApp gets paid days faster than the same bill sent to an inbox nobody checks." },
            { type: 'paragraph', text: "The problem is what happens next. Once you start billing through chat, your payment records live scattered across dozens of conversations, and by the end of the quarter nobody can say which invoices actually went out. Here is how to get the speed without the mess." },
            { type: 'heading', text: '1. Send a PDF, Not a Screenshot' },
            { type: 'paragraph', text: "A screenshot of an invoice is not an invoice. It cannot be forwarded to an accountant cleanly, it compresses badly on the recipient's phone, and it carries none of the document metadata a buyer needs for their own records. Always attach a proper PDF, named something a human can find later, such as INV-2026-0142-AcmeTextiles.pdf." },
            { type: 'heading', text: '2. Put the Three Things That Matter in the Message Itself' },
            { type: 'paragraph', text: "Your customer should not have to open the attachment to know what you want. The chat message should state the amount due, the due date, and how to pay. The PDF is the record; the message is the request. Keeping them separate is what turns a document into a payment." },
            { type: 'heading', text: '3. Use a Business Number, Not Your Personal One' },
            { type: 'paragraph', text: "Billing from a personal number blurs the line between your work and your life, and it makes handing the account to a colleague nearly impossible. A WhatsApp Business number gives you a catalogue, away messages, and labels for organising chats by payment status. If you are not ready to set one up, a shared business sending number is a reasonable starting point." },
            { type: 'blockquote', text: 'The point of billing over WhatsApp is not that it is casual. It is that it is fast. Everything else about the invoice should stay exactly as formal as it always was.' },
            { type: 'heading', text: '4. Record the Send, Not Just the Sale' },
            { type: 'paragraph', text: "This is the step most businesses skip. Every invoice you send over chat needs a corresponding entry in your billing system, marked as sent, with a date. Otherwise your only record of the transaction is a chat thread that any phone change can erase. If your invoicing software can send to WhatsApp directly, the record is created for you and the two never drift apart." },
            { type: 'heading', text: '5. Follow Up on a Schedule, Not on a Feeling' },
            { type: 'paragraph', text: "Chat makes chasing payment feel personal, so most owners delay it. Take the decision out of the moment: a short reminder three days before the due date, one on the day, and one a week after. Because you are working from a list of unpaid invoices rather than scrolling your chats, nobody gets messaged twice and nobody gets forgotten." },
            { type: 'heading', text: 'A Note on Consent' },
            { type: 'paragraph', text: "Send invoices over WhatsApp to customers who have agreed to receive them there. Unsolicited business messaging irritates recipients and can get a number restricted. Asking once, at the point of sale, is enough." }
        ]
    },
    {
        id: 'purchase-invoice-vs-sales-invoice',
        title: 'Purchase Invoice vs Sales Invoice: What Every Business Owner Should Know',
        subtitle: 'Two documents, opposite directions, and one of them is quietly costing you money if you are not recording it.',
        metaTitle: 'Purchase Invoice vs Sales Invoice: Key Differences Explained',
        metaDescription: 'Understand the difference between a purchase invoice and a sales invoice, why recording both matters for Input Tax Credit and margin tracking, and how to keep the two sides reconciled.',
        keywords: 'purchase invoice vs sales invoice, purchase invoice meaning, sales invoice difference, purchase register, input tax credit',
        author: 'Ravi Sharma, CA',
        date: 'July 30, 2026',
        category: 'Purchases',
        readTime: '7 min read',
        accent: '#2563eb',
        accentLight: '#eff6ff',
        content: [
            { type: 'paragraph', text: "Most business owners can describe a sales invoice without hesitation. Ask about the purchase side and the answer gets vaguer, usually something about a pile of supplier bills in a drawer. That gap is expensive, and it shows up in two places: the tax you overpay and the margins you cannot explain." },
            { type: 'heading', text: 'The Same Document, Seen From Two Sides' },
            { type: 'paragraph', text: "A single transaction produces one document that both parties record differently. When you sell goods, you issue a sales invoice and record revenue. The buyer receives that exact document and records it as a purchase invoice against their expenses. Nothing about the paper changes. Only the direction does." },
            { type: 'paragraph', text: "So a purchase invoice is simply a bill you have received from a supplier for something your business bought, whether that is raw material, stock for resale, or a service like accounting or transport." },
            { type: 'heading', text: 'Why the Purchase Side Is the One People Neglect' },
            { type: 'paragraph', text: "Sales invoices get recorded because the money is owed to you and you will chase it. Purchase invoices arrive already paid, or payable to someone who will chase you, so recording them feels optional. It is not. Under GST, the tax you paid on business purchases can generally be set off against the tax you collected on sales through Input Tax Credit. Every unrecorded supplier bill is credit you have simply chosen not to claim." },
            { type: 'blockquote', text: 'An unrecorded purchase invoice is not a missing piece of paper. It is tax you have already paid and will not get back.' },
            { type: 'heading', text: 'What a Purchase Register Actually Gives You' },
            { type: 'paragraph', text: "Recording purchases in the same system as your sales produces three things you cannot get from sales data alone. You get true gross margin, because you finally know what the goods cost. You get supplier history, so you can see who raised prices and when. And you get a purchase register that makes reconciliation at filing time a lookup rather than an excavation." },
            { type: 'heading', text: 'Matching the Two Sides' },
            { type: 'paragraph', text: "Reconciliation means confirming that the credit you are claiming matches what your suppliers actually reported. Discrepancies usually come from a small set of causes: the supplier filed late, someone typed a GSTIN incorrectly, or an invoice was recorded in the wrong period. Checking monthly keeps these small. Checking annually turns them into a project." },
            { type: 'heading', text: 'Practical Starting Point' },
            { type: 'paragraph', text: "If you are not recording purchases at all today, do not attempt to backfill a year of bills. Start with the current month, record every supplier invoice as it arrives, and let the register build forward. Three months of clean data is more useful than a year of half-remembered entries." }
        ]
    },
    {
        id: 'ocr-purchase-invoice-data-entry',
        title: 'Stop Typing Supplier Bills: How OCR Handles Purchase Invoice Data Entry',
        subtitle: 'Manual data entry is slow, and that is the least of its problems. Here is what changes when a scanner reads the bill instead.',
        metaTitle: 'OCR for Purchase Invoices: Automate Supplier Bill Data Entry',
        metaDescription: 'How OCR reads supplier bills and turns them into purchase invoice records automatically, what it gets right, where it still needs a human check, and how to roll it out safely.',
        keywords: 'ocr invoice data entry, scan purchase invoice, automate supplier bill entry, invoice scanning software',
        author: 'Orvine Operations',
        date: 'July 24, 2026',
        category: 'Purchases',
        readTime: '6 min read',
        accent: '#d97706',
        accentLight: '#fffbeb',
        content: [
            { type: 'paragraph', text: "A supplier bill has perhaps forty fields worth capturing: the vendor, the GSTIN, the date, the invoice number, and then a line item table that might run to thirty rows. Typing that takes a few minutes. Typing two hundred of them a month takes a person." },
            { type: 'paragraph', text: "Optical Character Recognition reads the document and extracts those fields for you. The technology is not new, but it has become reliable enough on ordinary phone photographs that it is now worth the setup for businesses far smaller than the ones that adopted it first." },
            { type: 'heading', text: 'What Actually Happens When You Scan a Bill' },
            { type: 'paragraph', text: "The system takes an image or PDF and works through it in stages. It finds the text and its position on the page, then identifies which pieces of text are which fields, using layout cues rather than fixed coordinates. Finally it maps the line items into rows, matching descriptions against your existing product catalogue where it can. What lands in front of you is a draft purchase invoice, filled in and waiting for approval." },
            { type: 'heading', text: 'The Error Rate Is Not Zero, and That Is Fine' },
            { type: 'paragraph', text: "OCR misreads things. Faded thermal paper, handwritten additions in the margin, an unusual multi-page layout, a currency symbol that looks like a digit. The correct mental model is not a machine that replaces the data entry clerk, but one that produces a first draft the clerk corrects." },
            { type: 'paragraph', text: "That distinction matters for how you roll it out. Never post scanned invoices straight to your books without review. Keep a confirmation step where a human sees the extracted values next to the original image and approves them." },
            { type: 'blockquote', text: 'The value of OCR is not that it is always right. It is that checking a filled form takes fifteen seconds and filling an empty one takes four minutes.' },
            { type: 'heading', text: 'What Improves Accuracy Most' },
            { type: 'paragraph', text: "Three habits do most of the work. Photograph bills flat and in good light, because skew and shadow cause more errors than any other factor. Keep your supplier list and product catalogue current, so the system has something to match against. And correct mistakes in the system rather than working around them, since consistent vendor formats get recognised more reliably over time." },
            { type: 'heading', text: 'Where the Time Actually Goes' },
            { type: 'paragraph', text: "Businesses that adopt scanning usually expect to save the typing. What they notice instead is that bills get recorded on the day they arrive rather than in a monthly catch-up session. The purchase register stops being a backlog, reconciliation stops being a crisis, and the month-end close moves from a week to an afternoon." }
        ]
    },
    {
        id: 'sales-report-metrics-to-track',
        title: '7 Numbers in Your Sales Report That Actually Predict Growth',
        subtitle: 'Revenue tells you what already happened. These figures tell you what is about to.',
        metaTitle: '7 Sales Report Metrics Small Businesses Should Track',
        metaDescription: 'The sales report metrics that matter beyond total revenue: gross margin, customer concentration, repeat rate, average invoice value, days to payment, and more.',
        keywords: 'sales report metrics, small business kpis, gross margin tracking, average invoice value, sales analytics',
        author: 'Yash Rasniya',
        date: 'July 18, 2026',
        category: 'Reports',
        readTime: '8 min read',
        accent: '#4f46e5',
        accentLight: '#eef2ff',
        content: [
            { type: 'paragraph', text: "Most owners open their sales report, look at the revenue total, compare it to last month, and close it. That number is real, but it is entirely backward-looking, and it hides almost everything that determines whether the next quarter goes well. Here are seven figures that carry more signal." },
            { type: 'heading', text: '1. Gross Margin, Not Revenue' },
            { type: 'paragraph', text: "Revenue growth with shrinking margin is a business getting busier and poorer at the same time. Track what is left after the cost of the goods you sold, as a percentage, month over month. A falling percentage during a rising revenue month is the single most useful early warning a small business gets, and it requires that you record purchases properly." },
            { type: 'heading', text: '2. Customer Concentration' },
            { type: 'paragraph', text: "Work out what share of the last quarter came from your largest customer, and from your top five. If one client is a third of your revenue, you do not have a business with a big client, you have a business with a single point of failure. Nothing about the number is wrong; not knowing it is." },
            { type: 'heading', text: '3. Repeat Purchase Rate' },
            { type: 'paragraph', text: "What proportion of the customers you billed this month had bought from you before? Selling to an existing customer costs a fraction of finding a new one, so a falling repeat rate means your acquisition costs are about to rise whether or not your revenue has moved yet." },
            { type: 'blockquote', text: 'Revenue is a scoreboard. Margin, concentration and repeat rate are the things that decide what the score will be next quarter.' },
            { type: 'heading', text: '4. Average Invoice Value' },
            { type: 'paragraph', text: "Total revenue divided by number of invoices. Watching this alongside invoice count separates two very different months that look identical on the top line: more customers buying the same amount, versus the same customers buying more. The strategies for continuing each are opposites." },
            { type: 'heading', text: '5. Days to Payment' },
            { type: 'paragraph', text: "The average gap between issuing an invoice and receiving the money. This is your cash flow expressed as a single number. A business can be profitable on paper and still fail because this figure crept from twenty days to fifty while nobody was measuring it." },
            { type: 'heading', text: '6. Share of Revenue Overdue' },
            { type: 'paragraph', text: "Of everything you have billed, what percentage is currently past its due date? Rising overdue share usually shows up a month or two before genuine collection trouble, which gives you time to tighten terms while the relationship is still comfortable." },
            { type: 'heading', text: '7. Top Products by Margin, Not Volume' },
            { type: 'paragraph', text: "Your best-selling item and your most profitable item are frequently not the same thing, and businesses routinely promote the wrong one. Rank your catalogue by total margin contributed rather than units moved, and the answer often reorders the list entirely." },
            { type: 'heading', text: 'How Often to Look' },
            { type: 'paragraph', text: "Monthly is right for all seven. Weekly invites overreaction to noise, and quarterly is too late to change anything. Put them on one page, look at the direction of travel rather than the absolute value, and act on the trends that persist for two months or more." }
        ]
    },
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

const CATEGORIES = ['All', 'Invoicing', 'Purchases', 'Inventory', 'Reports', 'Taxes'];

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
        <>
{activePost ? (
                <>
                    <title>{activePost.metaTitle || `${activePost.title} | Invoice Orvine`}</title>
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
                                name: 'Invoice Orvine',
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
                    <title>Billing, GST & Inventory Guides for Small Businesses | Invoice Orvine</title>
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
                        <button onClick={() => window.location.href = 'https://invoice.orvine.in/app/signup'} style={{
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
                        <button onClick={() => window.location.href = 'https://invoice.orvine.in/app/signup'} style={{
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
        </>
    );
}
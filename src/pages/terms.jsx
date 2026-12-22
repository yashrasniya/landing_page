import React, { useEffect } from 'react';
import orvineLogo from '../assets/orvine_logo.svg';

const LAST_UPDATED = '18 October 2026';
const CONTACT_EMAIL = 'yashrasniya3@gmail.com';

const SECTIONS = [
    {
        title: '1. Acceptance of Terms',
        body: [
            'These Terms of Service ("Terms") govern your use of Invoice Orvine, including the website at invoice.orvine.in, the web app and the Orvine Invoice mobile app (together, the "Service"). By creating an account or using the Service you agree to these Terms. If you do not agree, please do not use the Service.',
            'If you use the Service on behalf of a business, you confirm that you are authorised to accept these Terms for that business.',
        ],
    },
    {
        title: '2. Your Account',
        list: [
            'You must provide accurate information when you sign up and keep it up to date.',
            'You can sign in with email and password, Google, or a mobile number verified by a one-time password.',
            'You are responsible for keeping your login details secure and for all activity under your account. Tell us promptly if you suspect unauthorised access.',
            'You can invite team members to a company. You are responsible for the access you grant and for their use of the Service.',
        ],
    },
    {
        title: '3. What the Service Does',
        body: [
            'Invoice Orvine helps you create GST invoices and bills, manage customers, vendors and inventory, and view reports. Invoices and reports are generated from the information you enter.',
            'The Service is a tool to help you with billing. It does not provide legal, tax or accounting advice. You are responsible for the accuracy of your invoices, GST numbers, rates and filings, and for complying with the tax and other laws that apply to your business.',
        ],
    },
    {
        title: '4. Your Data',
        body: [
            'You own the data you put into the Service, including company details, customers, items and invoices. You give us permission to store and process it only to run and improve the Service for you, as described in our Privacy Policy.',
            'You are responsible for having the right to enter your customers’ and vendors’ information into the Service.',
        ],
    },
    {
        title: '5. Acceptable Use',
        body: ['You agree not to:'],
        list: [
            'use the Service for anything unlawful, fraudulent or misleading, including issuing false invoices;',
            'attempt to access other users’ data, or probe, disrupt or overload the Service;',
            'reverse engineer the Service or use automated means to scrape it, except through interfaces we provide;',
            'upload malicious code or content that infringes anyone else’s rights.',
        ],
    },
    {
        title: '6. Plans, Payments and Refunds',
        body: [
            'Some features are free and some need a paid plan. Prices and plan features are shown on our pricing page and may change; we will give notice before a change affects a plan you have already paid for.',
            'Paid plans renew for the period you choose unless you cancel before the renewal date. Fees are shown inclusive or exclusive of GST as stated at checkout. Unless the law requires otherwise or we state otherwise at purchase, fees already paid are non-refundable.',
        ],
    },
    {
        title: '7. Third-Party Services',
        body: [
            'The Service works with third parties such as Google sign-in, phone verification, WhatsApp messaging and payment providers. Your use of those services is also subject to their terms, and we are not responsible for them.',
        ],
    },
    {
        title: '8. Account Deletion and Termination',
        body: [
            'You can request deletion of your account from within the app. Once the deletion period ends, your account and its data are permanently removed, except where we must keep records to meet a legal obligation.',
            'We may suspend or end your access if you breach these Terms or if needed to protect the Service or other users. Where reasonable, we will tell you why.',
        ],
    },
    {
        title: '9. Availability and Changes',
        body: [
            'We work to keep the Service available and your data safe, but we do not promise it will be uninterrupted or error-free. We may add, change or remove features. We encourage you to export important records regularly.',
        ],
    },
    {
        title: '10. Disclaimer and Limit of Liability',
        body: [
            'The Service is provided "as is" and "as available". To the fullest extent permitted by law, Invoice Orvine is not liable for indirect or consequential loss, loss of profit or data, or penalties arising from tax filings, and our total liability for any claim is limited to the amount you paid us for the Service in the 12 months before the claim.',
        ],
    },
    {
        title: '11. Changes to These Terms',
        body: [
            'We may update these Terms from time to time. If a change is significant we will let you know in the app or by email. Continuing to use the Service after a change means you accept the updated Terms.',
        ],
    },
    {
        title: '12. Governing Law',
        body: ['These Terms are governed by the laws of India.'],
    },
];

const h2 = { fontSize: '22px', fontWeight: 800, color: '#1e293b', marginBottom: '16px', letterSpacing: '-0.5px' };
const p = { fontSize: '14px', color: '#475569', lineHeight: 1.8, marginBottom: '12px' };
const ul = { paddingLeft: '24px', fontSize: '14px', color: '#475569', lineHeight: 1.8 };

const TermsOfService = ({ onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <title>Terms of Service - Invoice Orvine</title>
            <meta name="description" content="Terms of service for using Invoice Orvine." />
            <link rel="canonical" href="https://invoice.orvine.in/terms/" />
            <div style={{ fontFamily: "'Times New Roman', Times, serif", background: '#f8fafc', minHeight: '100vh', overflowX: 'hidden' }}>
                <header style={{ background: 'white', padding: '0 24px', borderBottom: '1px solid #f1f5f9' }}>
                    <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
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
                            }}><span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Invoice Orvine</span></span>
                        </div>
                        <button onClick={onBack} style={{
                            fontSize: '14px', fontWeight: 600, color: '#64748b', background: 'transparent',
                            border: 'none', cursor: 'pointer', padding: '8px 14px', borderRadius: '8px', transition: 'background 0.2s',
                        }}
                            onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >Back to Home</button>
                    </div>
                </header>

                <main style={{ maxWidth: '800px', margin: '60px auto', padding: '0 24px' }}>
                    <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                        <div style={{ display: 'inline-block', background: '#eef2ff', borderRadius: '99px', padding: '6px 18px', marginBottom: '20px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 700, color: '#4f46e5', letterSpacing: '0.05em' }}>LEGAL</span>
                        </div>
                        <h1 style={{ fontSize: 'clamp(32px, 5vw, 42px)', fontWeight: 900, color: '#0f172a', marginBottom: '16px', letterSpacing: '-1px' }}>
                            Terms of Service
                        </h1>
                        <p style={{ fontSize: '16px', color: '#64748b' }}>Last updated: {LAST_UPDATED}</p>
                    </div>

                    <div style={{ background: 'white', borderRadius: '24px', padding: 'clamp(24px, 5vw, 48px)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9' }}>
                        {SECTIONS.map(s => (
                            <section key={s.title} style={{ marginBottom: '40px' }}>
                                <h2 style={h2}>{s.title}</h2>
                                {s.body?.map((t, i) => <p key={i} style={p}>{t}</p>)}
                                {s.list && (
                                    <ul style={ul}>
                                        {s.list.map((t, i) => <li key={i} style={{ marginBottom: '8px' }}>{t}</li>)}
                                    </ul>
                                )}
                            </section>
                        ))}
                        <section>
                            <h2 style={h2}>13. Contact Us</h2>
                            <p style={{ ...p, marginBottom: 0 }}>
                                Questions about these Terms? Email us at{' '}
                                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#4f46e5', fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
                            </p>
                        </section>
                    </div>
                </main>

                <footer style={{ background: '#0f172a', padding: '32px 24px', textAlign: 'center', marginTop: '64px' }}>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>© {new Date().getFullYear()} Invoice Orvine. All rights reserved.</p>
                </footer>
            </div>
        </>
    );
};

export default TermsOfService;

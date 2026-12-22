import React, { useEffect } from 'react';
import orvineLogo from '../assets/orvine_logo.svg';

const LAST_UPDATED = '18 October 2026';
const CONTACT_EMAIL = 'yashrasniya3@gmail.com';

const h2 = { fontSize: '22px', fontWeight: 800, color: '#1e293b', marginBottom: '16px', letterSpacing: '-0.5px' };
const p = { fontSize: '14px', color: '#475569', lineHeight: 1.8, marginBottom: '12px' };
const ul = { paddingLeft: '24px', fontSize: '14px', color: '#475569', lineHeight: 1.8 };

const DeleteAccount = ({ onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <title>Delete Your Account - Orvine Invoice</title>
            <meta name="description" content="How to delete your Orvine Invoice account and data." />
            <link rel="canonical" href="https://invoice.orvine.in/delete-account/" />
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
                            }}><span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine Invoice</span></span>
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
                            Delete Your Account
                        </h1>
                        <p style={{ fontSize: '16px', color: '#64748b' }}>Last updated: {LAST_UPDATED}</p>
                    </div>

                    <div style={{ background: 'white', borderRadius: '24px', padding: 'clamp(24px, 5vw, 48px)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9' }}>
                        <section style={{ marginBottom: '40px' }}>
                            <h2 style={h2}>Delete from the app</h2>
                            <ol style={ul}>
                                <li style={{ marginBottom: '8px' }}>Open the Orvine Invoice app and sign in.</li>
                                <li style={{ marginBottom: '8px' }}>Go to <strong>Profile</strong> and scroll to <strong>Delete account</strong>.</li>
                                <li style={{ marginBottom: '8px' }}>Tap <strong>Delete my account</strong>, enter your password, and confirm.</li>
                            </ol>
                            <p style={p}>Your account is locked immediately and you are signed out on all devices.</p>
                        </section>
                        <section style={{ marginBottom: '40px' }}>
                            <h2 style={h2}>Can't open the app?</h2>
                            <p style={p}>
                                If you uninstalled the app or can't sign in, email{' '}
                                <a href={`mailto:${CONTACT_EMAIL}?subject=Delete%20my%20Invoice%20Orvine%20account`} style={{ color: '#4f46e5', fontWeight: 600 }}>{CONTACT_EMAIL}</a>{' '}
                                from the email address on your account, with the subject "Delete my Orvine Invoice account". We may ask you to confirm it is you, and we will reply within 7 days.
                            </p>
                        </section>
                        <section style={{ marginBottom: '40px' }}>
                            <h2 style={h2}>What gets deleted</h2>
                            <p style={p}>After a 40-day period, we permanently delete:</p>
                            <ul style={ul}>
                                <li style={{ marginBottom: '8px' }}>your profile, sign-in details and linked Google or phone sign-in;</li>
                                <li style={{ marginBottom: '8px' }}>the invoices, customers, vendors, items and files you created;</li>
                                <li style={{ marginBottom: '8px' }}>your company and its data, if nobody else remains in that company;</li>
                                <li style={{ marginBottom: '8px' }}>your push-notification tokens, which are removed straight away.</li>
                            </ul>
                            <p style={p}>
                                We may keep limited records where the law requires it, for example tax or payment records, and backups clear on their normal schedule.
                                If other people are in your company, their access continues; ask them to export any invoices you need first.
                            </p>
                        </section>
                        <section>
                            <h2 style={h2}>Before you delete</h2>
                            <ul style={{ ...ul, marginBottom: 0 }}>
                                <li style={{ marginBottom: '8px' }}>Deleting your account does <strong>not</strong> cancel a paid plan. Cancel it first to avoid further charges.</li>
                                <li style={{ marginBottom: '8px' }}>Export or download any invoices and reports you want to keep. Deletion cannot be undone once the 40 days pass.</li>
                                <li style={{ marginBottom: '8px' }}>Want to cancel the deletion? Email us within the 40 days and we will restore your account.</li>
                            </ul>
                        </section>
                    </div>
                </main>

                <footer style={{ background: '#0f172a', padding: '32px 24px', textAlign: 'center', marginTop: '64px' }}>
                    <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>© {new Date().getFullYear()} Orvine Invoice. All rights reserved.</p>
                </footer>
            </div>
        </>
    );
};

export default DeleteAccount;

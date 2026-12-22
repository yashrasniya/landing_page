import React, { useEffect } from 'react';
import orvineLogo from '../assets/orvine_logo.svg';

const LAST_UPDATED = '22 December 2026';
const CONTACT_EMAIL = 'yashrasniya3@gmail.com';

const SECTIONS = [
    {
        title: 'Who We Are',
        body: [
            'Orvine Invoice ("we", "us") provides GST invoicing and billing tools through the website at invoice.orvine.in, the web app, and the Orvine Invoice mobile app (together, the "Service"). This policy explains what personal data we collect, why, who we share it with, and the choices you have. It applies to people who use the Service and to visitors of our website.',
        ],
    },
    {
        title: 'Our Role: Controller and Processor',
        body: [
            'For your own account details (name, email, mobile number, sign-in data), we decide why and how the data is used, so we are the "data fiduciary" (controller) under Indian law.',
            'For the business data you enter, such as your customers, vendors, items and invoices, you decide what is collected and why, and we process it on your behalf to provide the Service. In that case you are responsible for having a lawful basis and any consent needed from the people on your invoices. We use that data only to run the Service for you.',
        ],
    },
    {
        title: 'Data We Collect',
        subsections: [
            {
                label: 'Account data',
                body: 'Your name, email address, mobile number and password (stored only as a one-way hash). If you sign in with Google we receive your Google account ID, email and profile picture. If you sign in with your phone we receive your verified mobile number.',
            },
            {
                label: 'Business data you enter',
                body: 'Company name, address, GSTIN, PAN, bank details, logo and invoice settings; customer and vendor details; items, prices and stock; invoices, bills and the payment status you record; and any photos you attach to line items or scan into the app. This may include personal data about your customers and vendors, which you are responsible for having the right to enter.',
            },
            {
                label: 'Team data',
                body: 'The email addresses and roles of people you invite to your company, and the permissions you give them.',
            },
            {
                label: 'Payment data',
                body: 'When you buy a paid plan, payment is handled by Razorpay. We receive your plan, billing status and payment references. We do not receive or store your full card, UPI or bank login details.',
            },
            {
                label: 'Device and usage data',
                body: 'Your IP address, device type and operating system, app version, and a push-notification token for your device. We also keep an activity log of important actions on a company account (for example, who changed a role) so admins can review them.',
            },
        ],
    },
    {
        title: 'Permissions the App Asks For',
        list: [
            'Camera: only to scan product barcodes and capture bills or photos when you choose to. Images are uploaded only when you save them.',
            'Notifications: to send you alerts about your account and invoices. You can turn these off in your phone settings.',
            'Face ID, fingerprint or device lock: to unlock the app. Your biometric data stays on your device; we never receive it.',
        ],
    },
    {
        title: 'How We Use Your Data',
        list: [
            'To create and run your account, and to let you sign in.',
            'To generate invoices, reports and PDFs, and to store your business records for you.',
            'To send invoices and messages you ask us to send, including through WhatsApp or email.',
            'To process payments and manage your plan.',
            'To send service messages such as sign-in codes, invitations, receipts and security alerts.',
            'To keep the Service secure, prevent fraud and abuse, fix bugs and improve features.',
            'To meet legal obligations, such as tax, accounting and law-enforcement requirements.',
        ],
        after: 'We rely on your consent (given when you create an account and accept these terms) and on what is necessary to provide the Service you asked for, to meet legal obligations, and for other lawful uses the law permits. You can withdraw consent at any time, but then we may no longer be able to provide the Service. We do not sell your personal data, and we do not use your invoices or customer records for advertising.',
    },
    {
        title: 'Who We Share Data With',
        body: ['We share data only with service providers that help us run the Service, and only what they need:'],
        list: [
            'Google, for Google sign-in.',
            'Google Firebase, for phone number verification (one-time passwords) and push notifications.',
            'Expo, for delivering push notifications to the app.',
            'Razorpay, for subscription payments.',
            'Meta (WhatsApp Business Platform), when you use WhatsApp to send invoices. The recipient\u2019s number and the message content are passed to WhatsApp.',
            'Umami, for website visit statistics on our public website.',
            'Our hosting and email providers, who store data and send email on our behalf.',
        ],
        after: 'Within your company, other members can see the business data their role allows. We may also disclose data if required by law or to protect the rights, safety or property of our users or the Service. If our business is ever sold or merged, your data may transfer to the new owner under this policy.',
    },
    {
        title: 'How Long We Keep Data',
        body: [
            'We keep your data while your account is active. When you ask to delete your account, it is locked straight away and permanently deleted after a 40-day period, along with your company data if no one else remains in that company. Some records may be kept longer where the law requires, for example for tax or fraud-prevention purposes, and backups are cleared on their normal schedule.',
            'Activity logs are append-only and may be kept for as long as the company account exists.',
            'Deleting your account does not cancel an active paid plan. Cancel it first if you do not want to be charged again. Full steps, including a way to request deletion if you no longer have the app, are on our Delete Your Account page.',
        ],
    },
    {
        title: 'Security',
        body: [
            'We protect your data with measures such as encrypted connections, hashed passwords, access controls by role, and limiting staff access to what is needed. No system is completely secure, so please use a strong password, keep your device locked, and tell us right away if you suspect unauthorised access.',
            'If a personal data breach affects you, we will tell you and the Data Protection Board of India as the law requires, explaining what happened, what data was involved, and what you can do.',
        ],
    },
    {
        title: 'Your Rights and Choices',
        body: ['Under India\u2019s Digital Personal Data Protection Act, 2023 and other applicable law, you can:'],
        list: [
            'ask to access the personal data we hold about you;',
            'ask us to correct or update it (most details can also be edited in the app);',
            'ask us to delete it, which you can do from the Profile screen in the app or by emailing us;',
            'withdraw your consent, for example by turning off notifications or by deleting your account;',
            'nominate another person to exercise your rights if you die or become unable to do so;',
            'make a complaint to us, and if we cannot resolve it, to the Data Protection Board of India.',
        ],
        after: 'To use a right, email us at the address below. We may need to confirm it is really you first. If you are a customer or vendor listed on someone else\u2019s invoice, please contact that business, which controls that data; we will assist them where we can.',
    },
    {
        title: 'Children',
        body: ['The Service is for businesses and is not meant for anyone under 18. We do not knowingly collect personal data from children. If you think a child has given us data, tell us and we will delete it.'],
    },
    {
        title: 'Cookies and Website Data',
        body: [
            'Our website and web app use only the cookies and local storage needed to keep you signed in and remember basic settings. We do not use advertising cookies.',
            'On our public website (invoice.orvine.in) we use Umami, a privacy-focused analytics service, to count visits and see which pages and buttons people use. Umami does not use cookies, and we do not use it to identify you or build a profile about you. It records technical details such as the pages you open, your browser and device type, your approximate location (such as the country) and the site you came from. We do not collect this information if your browser sends a "Do Not Track" signal.',
        ],
    },
    {
        title: 'Where Your Data Is Processed',
        body: ['Your data is stored on servers we or our providers operate. Some providers named above (such as Google, Meta and Razorpay) may process data outside India. We choose providers that protect data to a similar standard.'],
    },
    {
        title: 'Grievance Officer',
        body: [
            'If you have a complaint about how we handle your personal data, or you want to use any of your rights, contact our Grievance Officer at the email below. We acknowledge complaints within 7 days and aim to resolve them within 30 days. If you are not satisfied with our response, you can complain to the Data Protection Board of India.',
            'Grievance Officer, Orvine Invoice \u00b7 Email: ' + CONTACT_EMAIL,
        ],
    },
    {
        title: 'Changes to This Policy',
        body: ['We may update this policy as the Service changes. If a change is significant we will let you know in the app or by email, and we will update the date at the top of this page.'],
    },
];

const h2 = { fontSize: '22px', fontWeight: 800, color: '#1e293b', marginBottom: '16px', letterSpacing: '-0.5px' };
const p = { fontSize: '14px', color: '#475569', lineHeight: 1.8, marginBottom: '12px' };
const ul = { paddingLeft: '24px', fontSize: '14px', color: '#475569', lineHeight: 1.8, marginBottom: '12px' };

const PrivacyPolicy = ({ onBack }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <title>Privacy Policy - Orvine Invoice</title>
            <meta name="description" content="How Orvine Invoice collects, uses and protects your personal data." />
            <link rel="canonical" href="https://invoice.orvine.in/privacy/" />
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
                            Privacy Policy
                        </h1>
                        <p style={{ fontSize: '16px', color: '#64748b' }}>Last updated: {LAST_UPDATED}</p>
                    </div>

                    <div style={{ background: 'white', borderRadius: '24px', padding: 'clamp(24px, 5vw, 48px)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid #f1f5f9' }}>
                        <div style={{ background: '#eef2ff', border: '1px solid #e0e7ff', borderRadius: '16px', padding: '20px 24px', marginBottom: '40px' }}>
                            <h2 style={{ ...h2, fontSize: '18px', marginBottom: '10px' }}>Summary</h2>
                            <ul style={{ ...ul, marginBottom: 0 }}>
                                <li>We collect your account details and the business data you enter, to run your invoicing.</li>
                                <li>We do not sell your data or use it for advertising.</li>
                                <li>We share data only with providers we need, such as Google, Firebase, Razorpay and WhatsApp.</li>
                                <li>You can access, correct and delete your data. Account deletion completes within 40 days.</li>
                                <li>Questions or complaints: <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#4f46e5', fontWeight: 600 }}>{CONTACT_EMAIL}</a>.</li>
                            </ul>
                        </div>
                        {SECTIONS.map((s, i) => (
                            <section key={s.title} style={{ marginBottom: '40px' }}>
                                <h2 style={h2}>{i + 1}. {s.title}</h2>
                                {s.body?.map((t, i) => <p key={i} style={p}>{t}</p>)}
                                {s.subsections?.map(sub => (
                                    <p key={sub.label} style={p}><strong style={{ color: '#1e293b' }}>{sub.label}.</strong> {sub.body}</p>
                                ))}
                                {s.list && (
                                    <ul style={ul}>
                                        {s.list.map((t, i) => <li key={i} style={{ marginBottom: '8px' }}>{t}</li>)}
                                    </ul>
                                )}
                                {s.after && <p style={p}>{s.after}</p>}
                            </section>
                        ))}
                        <p style={p}>
                            To delete your account, see{' '}
                            <a href="/delete-account" style={{ color: '#4f46e5', fontWeight: 600 }}>Delete Your Account</a>.
                        </p>
                        <section>
                            <h2 style={h2}>{SECTIONS.length + 1}. Contact Us</h2>
                            <p style={{ ...p, marginBottom: 0 }}>
                                For questions, requests or complaints about your data, email us at{' '}
                                <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: '#4f46e5', fontWeight: 600 }}>{CONTACT_EMAIL}</a>.
                            </p>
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

export default PrivacyPolicy;

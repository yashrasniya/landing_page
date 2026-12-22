import React, { useEffect } from 'react';
import orvineLogo from "../assets/orvine_logo.svg";
import { CONTACT } from '../contact';

const ROWS = [
    { label: 'Business name', value: CONTACT.businessName },
    { label: 'Address', value: CONTACT.address },
    { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { label: 'WhatsApp', value: CONTACT.whatsapp, href: `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}` },
];

export default function ContactPage({ onBack }) {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const rows = ROWS.filter(row => row.value);

    return (
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: '#f8fafc', minHeight: '100vh' }}>
            <title>Contact - Orvine Invoice</title>
            <meta name="description" content="How to contact Orvine Invoice." />
            <link rel="canonical" href="https://invoice.orvine.in/contact" />
            <header style={{ background: 'white', padding: '0 16px', borderBottom: '1px solid #f1f5f9' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }} onClick={onBack}>
                        <img src={orvineLogo} alt="" style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', padding: '2px', boxSizing: 'border-box' }} />
                        <span style={{ fontSize: '18px', fontWeight: 800, color: '#4f46e5' }}>Orvine Invoice</span>
                    </div>
                    <button onClick={onBack} style={{ fontSize: '14px', fontWeight: 600, color: '#64748b', background: 'transparent', border: 'none', cursor: 'pointer' }}>Back to Home</button>
                </div>
            </header>

            <main style={{ maxWidth: '640px', margin: '48px auto', padding: '0 16px' }}>
                <h1 style={{ fontSize: 'clamp(30px, 5vw, 42px)', fontWeight: 900, color: '#0f172a', marginBottom: '24px' }}>Contact us</h1>
                <dl style={{ background: 'white', borderRadius: '20px', padding: '8px 24px', border: '1px solid #f1f5f9' }}>
                    {rows.map(row => (
                        <div key={row.label} style={{ padding: '16px 0' }}>
                            <dt style={{ fontSize: '13px', fontWeight: 700, color: '#64748b', marginBottom: '4px' }}>{row.label}</dt>
                            <dd style={{ margin: 0, fontSize: '17px', color: '#0f172a', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>
                                {row.href ? <a href={row.href} style={{ color: '#4f46e5' }}>{row.value}</a> : row.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </main>
        </div>
    );
}

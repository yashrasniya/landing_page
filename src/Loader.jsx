import React from 'react';
import orvineLogo from './assets/orvine_logo.svg';

const Loader = () => {
    return (
        <div style={{
            position: 'fixed', inset: 0, zIndex: 2000,
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '20px',
            background: '#ffffff',
            fontFamily: "'Inter', 'Segoe UI', sans-serif",
        }}>
            <style>{`
                @keyframes loaderSpin { to { transform: rotate(360deg); } }
                @keyframes loaderPulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }
            `}</style>

            <div style={{ position: 'relative', width: '72px', height: '72px' }}>
                {/* Spinning ring */}
                <div style={{
                    position: 'absolute', inset: 0,
                    borderRadius: '50%',
                    border: '3px solid #eef2ff',
                    borderTopColor: '#4f46e5',
                    animation: 'loaderSpin 0.8s linear infinite',
                }} />
                {/* Logo mark */}
                <div style={{
                    position: 'absolute', inset: '14px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 6px 18px rgba(79,70,229,0.28)',
                    animation: 'loaderPulse 1.4s ease-in-out infinite',
                }}>
                    <img src={orvineLogo} style={{ width: '85%', height: '85%', objectFit: 'contain' }} alt="" />
                </div>
            </div>

            <p style={{
                margin: 0, fontSize: '14px', fontWeight: 600,
                color: '#64748b', letterSpacing: '0.2px',
            }}>
                Loading<span style={{ fontFamily: "'JetBrains Mono', monospace" }}> Orvine Invoice</span>…
            </p>
        </div>
    );
};

export default Loader;

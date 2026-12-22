import React, { useState } from 'react';

/* Phone and tablet menu for the public pages. items: [{ label, onClick }] */
export default function PublicMenu({ items }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="public-menu">
            <style>{`
              .public-menu { display: none; }
              @media (max-width: 960px) {
                .public-menu { display: block; }
              }
            `}</style>
            <button
                type="button"
                aria-label="Menu"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
                style={{
                    width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: 'white', border: '1px solid #e2e8f0', borderRadius: '10px', cursor: 'pointer', padding: 0,
                }}
            >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#334155" strokeWidth="2" strokeLinecap="round">
                    <path d={open ? 'M5 5l10 10M15 5L5 15' : 'M3 5h14M3 10h14M3 15h14'} />
                </svg>
            </button>
            {open && (
                <nav style={{
                    position: 'absolute', top: '68px', left: 0, right: 0, background: 'white',
                    borderBottom: '1px solid #e2e8f0', boxShadow: '0 12px 24px rgba(0,0,0,0.08)', padding: '8px 16px 16px',
                }}>
                    {items.map(item => (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => { setOpen(false); item.onClick(); }}
                            style={{
                                display: 'block', width: '100%', textAlign: 'left', padding: '12px 8px',
                                fontSize: '15px', fontWeight: 600, color: '#334155',
                                background: 'transparent', border: 'none', cursor: 'pointer',
                            }}
                        >{item.label}</button>
                    ))}
                </nav>
            )}
        </div>
    );
}

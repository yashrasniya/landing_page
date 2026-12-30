import React, { useState } from 'react';
import { Check, X, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import orvineLogo from "../assets/orvine_logo.svg";

const plans = [
  {
    "id": 1,
    "code": "free",
    "name": "Free",
    "description": "Perfect for getting started",
    "monthly_price": "0",
    "yearly_price": "0",
    "features": [
      {
        "code": "invoicing",
        "name": "Invoicing",
        "limits": {
          "invoices_per_month": 50,
          "users": 2
        }
      },
      {
        "code": "inventory",
        "name": "Inventory",
        "limits": {}
      },
      {
        "code": "whatsapp_shared_number",
        "name": "Shared WhatsApp Number",
        "limits": {
          "sends_per_day": 5
        }
      },
      {
        "code": "template_designer",
        "name": "Template Designer",
        "limits": {}
      },
      {
        "code": "purchases_invoice",
        "name": "Purchases Invoice",
        "limits": {
          "users": 2,
          "invoices_per_month": 20
        }
      }
    ],
    "is_current": true
  },
  {
    "id": 2,
    "code": "pro",
    "name": "Pro",
    "description": "For growing businesses",
    "monthly_price": "499",
    "yearly_price": "4999",
    "features": [
      {
        "code": "invoicing",
        "name": "Invoicing",
        "limits": {
          "invoices_per_month": 1000,
          "users": 10
        }
      },
      {
        "code": "inventory",
        "name": "Inventory",
        "limits": {}
      },
      {
        "code": "whatsapp_integration",
        "name": "WhatsApp Integration",
        "limits": {}
      },
      {
        "code": "template_designer",
        "name": "Template Designer",
        "limits": {}
      },
      {
        "code": "whatsapp_shared_number",
        "name": "Shared WhatsApp Number",
        "limits": {
          "sends_per_day": 50
        }
      },
      {
        "code": "advanced_reports",
        "name": "Advanced Reports",
        "limits": {}
      },
      {
        "code": "bulk_export",
        "name": "Bulk Export",
        "limits": {}
      },
      {
        "code": "purchases_invoice",
        "name": "Purchases Invoice",
        "limits": {}
      },
      {
        "code": "ocr_purchase_invoice",
        "name": "OCR Purchase Invoice",
        "limits": {}
      },
      {
        "code": "girvi",
        "name": "Girvi (Pledge Loans)",
        "limits": {},
        "note": "Loans against ornaments, with interest, payments and receipts",
        "link": "/blog/girvi-pledge-loan-management"
      }
    ],
    "is_current": false
  },
  {
    "id": 3,
    "code": "enterprise",
    "name": "Enterprise",
    "description": "For large scale operations",
    "monthly_price": "1999",
    "yearly_price": "19999",
    "features": [
      {
        "code": "invoicing",
        "name": "Invoicing",
        "limits": {}
      },
      {
        "code": "inventory",
        "name": "Inventory",
        "limits": {}
      },
      {
        "code": "whatsapp_integration",
        "name": "WhatsApp Integration",
        "limits": {}
      },
      {
        "code": "template_designer",
        "name": "Template Designer",
        "limits": {}
      },
      {
        "code": "advanced_reports",
        "name": "Advanced Reports",
        "limits": {}
      },
      {
        "code": "api_access",
        "name": "API Access",
        "limits": {}
      },
      {
        "code": "whatsapp_shared_number",
        "name": "Shared WhatsApp Number",
        "limits": {}
      },
      {
        "code": "bulk_export",
        "name": "Bulk Export",
        "limits": {}
      },
      {
        "code": "purchases_invoice",
        "name": "Purchases Invoice",
        "limits": {}
      },
      {
        "code": "ocr_purchase_invoice",
        "name": "OCR Purchase Invoice",
        "limits": {}
      },
      {
        "code": "girvi",
        "name": "Girvi (Pledge Loans)",
        "limits": {},
        "note": "Loans against ornaments, with interest, payments and receipts",
        "link": "/blog/girvi-pledge-loan-management"
      }
    ],
    "is_current": false
  }
];

export default function PricingPage({ onBack }) {
    const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'yearly'

    const formatLimit = (limitObj, featureCode) => {
        if (!limitObj || Object.keys(limitObj).length === 0) return "Unlimited";
        const parts = [];
        if (limitObj.invoices_per_month) parts.push(`${limitObj.invoices_per_month} invoices/mo`);
        if (limitObj.users) parts.push(`Up to ${limitObj.users} users`);
        if (limitObj.sends_per_day) parts.push(`${limitObj.sends_per_day} msgs/day`);
        return parts.join(' • ') || "Included";
    };

    return (
        <>
<title>Pricing - Orvine Invoice</title>
            <meta name="description" content="Simple, transparent pricing for your business." />
            <link rel="canonical" href="https://invoice.orvine.in/pricing/" />
        <div style={{ 
            fontFamily: "'Inter', 'Segoe UI', sans-serif", 
            background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', 
            minHeight: '100vh', 
            overflowX: 'hidden' 
        }}>
            {/* ─────────────── NAVBAR ─────────────── */}
            <header style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                padding: '0 24px',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 1px 24px rgba(0,0,0,0.07)',
            }}>
                <div style={{
                    maxWidth: '1100px', margin: '0 auto',
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    height: '68px',
                }}>
                    {/* Logo & Back button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <button onClick={onBack} style={{
                            background: 'transparent', border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', gap: '6px',
                            color: '#64748b', fontSize: '14px', fontWeight: 600,
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#0f172a'}
                        onMouseLeave={e => e.currentTarget.style.color = '#64748b'}>
                            <ArrowLeft size={16} /> Back
                        </button>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div style={{
                                width: '36px', height: '36px', borderRadius: '10px',
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                            }}>
                                <img src={orvineLogo} style={{ width: '90%', height: '90%', objectFit: 'contain' }} alt="Orvine" />
                            </div>
                            <span style={{
                                fontSize: '20px', fontWeight: 800,
                                background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                                letterSpacing: '-0.5px',
                            }}> <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>Orvine Invoice</span></span>
                        </div>
                    </div>
                </div>
            </header>

            {/* ─────────────── HERO SECTION ─────────────── */}
            <main style={{ paddingTop: '120px', paddingBottom: '80px', maxWidth: '1200px', margin: '0 auto', paddingLeft: '24px', paddingRight: '24px' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 style={{ 
                        fontSize: '48px', fontWeight: 800, color: '#0f172a', marginBottom: '16px', letterSpacing: '-1px'
                    }}>Simple, transparent pricing</h1>
                    <p style={{ 
                        fontSize: '18px', color: '#64748b', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6'
                    }}>
                        Choose the perfect plan for your business. Upgrade or downgrade at any time.
                    </p>

                    {/* Toggle Switch */}
                    <div style={{ 
                        display: 'inline-flex', background: '#e2e8f0', borderRadius: '30px', padding: '6px', 
                        marginTop: '40px', position: 'relative' 
                    }}>
                        <button onClick={() => setBillingCycle('monthly')} style={{
                            background: billingCycle === 'monthly' ? '#fff' : 'transparent',
                            color: billingCycle === 'monthly' ? '#0f172a' : '#64748b',
                            boxShadow: billingCycle === 'monthly' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                            border: 'none', padding: '10px 24px', borderRadius: '24px', 
                            fontSize: '15px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s ease'
                        }}>Monthly</button>
                        <button onClick={() => setBillingCycle('yearly')} style={{
                            background: billingCycle === 'yearly' ? '#fff' : 'transparent',
                            color: billingCycle === 'yearly' ? '#0f172a' : '#64748b',
                            boxShadow: billingCycle === 'yearly' ? '0 2px 8px rgba(0,0,0,0.1)' : 'none',
                            border: 'none', padding: '10px 24px', borderRadius: '24px', 
                            fontSize: '15px', fontWeight: 600, cursor: 'pointer', transition: 'all 0.3s ease',
                            display: 'flex', alignItems: 'center', gap: '8px'
                        }}>
                            Yearly
                            <span style={{
                                background: '#ffffff', color: '#4f46e5', padding: '2px 8px',
                                border: '1px solid #e2e8f0',
                                borderRadius: '12px', fontSize: '11px', fontWeight: 700
                            }}>Save 20%</span>
                        </button>
                    </div>
                </div>

                {/* ─────────────── PRICING CARDS ─────────────── */}
                <div style={{ 
                    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                    gap: '30px', alignItems: 'stretch' 
                }}>
                    {plans.map((plan) => {
                        const isPro = plan.code === 'pro';
                        const price = billingCycle === 'monthly' ? plan.monthly_price : plan.yearly_price;
                        
                        return (
                            <div key={plan.id} style={{
                                background: '#fff', 
                                borderRadius: '24px',
                                padding: '40px',
                                position: 'relative',
                                display: 'flex',
                                flexDirection: 'column',
                                boxShadow: isPro 
                                    ? '0 20px 40px -15px rgba(79,70,229,0.3)' 
                                    : '0 4px 20px -2px rgba(0,0,0,0.05)',
                                border: isPro ? '2px solid #4f46e5' : '1px solid #e2e8f0',
                                transform: isPro ? 'scale(1.02)' : 'scale(1)',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                                zIndex: isPro ? 10 : 1
                            }}
                            onMouseEnter={e => {
                                if(!isPro) {
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.1)';
                                }
                            }}
                            onMouseLeave={e => {
                                if(!isPro) {
                                    e.currentTarget.style.transform = 'scale(1)';
                                    e.currentTarget.style.boxShadow = '0 4px 20px -2px rgba(0,0,0,0.05)';
                                }
                            }}>
                                {isPro && (
                                    <div style={{
                                        position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                                        background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
                                        color: '#fff', fontSize: '12px', fontWeight: 800, textTransform: 'uppercase',
                                        letterSpacing: '1px', padding: '6px 16px', borderRadius: '20px',
                                        boxShadow: '0 4px 12px rgba(79,70,229,0.3)',
                                    }}>Most Popular</div>
                                )}

                                <div>
                                    <h3 style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>{plan.name}</h3>
                                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px', minHeight: '42px' }}>{plan.description}</p>
                                    
                                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '32px' }}>
                                        <span style={{ fontSize: '48px', fontWeight: 800, color: '#0f172a', letterSpacing: '-1.5px' }}>
                                            ₹{price}
                                        </span>
                                        <span style={{ color: '#64748b', fontWeight: 500 }}>
                                            /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                                        </span>
                                    </div>

                                    <button style={{
                                        width: '100%', padding: '14px', borderRadius: '12px', fontSize: '16px', fontWeight: 600,
                                        border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                                        background: isPro ? 'linear-gradient(135deg, #4f46e5, #7c3aed)' : '#f1f5f9',
                                        color: isPro ? '#fff' : '#0f172a',
                                        boxShadow: isPro ? '0 8px 20px -6px rgba(79,70,229,0.4)' : 'none',
                                    }}
                                    onMouseEnter={e => {
                                        if(!isPro) e.currentTarget.style.background = '#e2e8f0';
                                        else e.currentTarget.style.opacity = '0.9';
                                    }}
                                    onMouseLeave={e => {
                                        if(!isPro) e.currentTarget.style.background = '#f1f5f9';
                                        else e.currentTarget.style.opacity = '1';
                                    }}
                                    onClick={() => window.location.href = 'https://invoice.orvine.in/app/signup'}
                                    >
                                        {plan.code === 'free' ? 'Create free account' : 'Get Started'}
                                    </button>
                                </div>

                                <div style={{ marginTop: '40px', flex: 1 }}>
                                    <p style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                        What's included:
                                    </p>
                                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                        {plan.features.map((feature, idx) => (
                                            <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                                <div style={{ 
                                                    background: isPro ? '#eef2ff' : '#f1f5f9', 
                                                    color: isPro ? '#4f46e5' : '#64748b', 
                                                    padding: '4px', borderRadius: '50%', flexShrink: 0 
                                                }}>
                                                    <Check size={14} strokeWidth={3} />
                                                </div>
                                                <div>
                                                    <span style={{ fontSize: '15px', color: '#334155', fontWeight: 500, display: 'block' }}>
                                                        {feature.name}
                                                    </span>
                                                    {feature.note && (
                                                        <span style={{ fontSize: '13px', color: '#64748b', marginTop: '2px', display: 'block' }}>
                                                            {feature.note}
                                                        </span>
                                                    )}
                                                    {feature.link && (
                                                        <Link to={feature.link} style={{ fontSize: '13px', fontWeight: 600, color: '#4f46e5', textDecoration: 'none' }}>
                                                            How it works →
                                                        </Link>
                                                    )}
                                                    {Object.keys(feature.limits).length > 0 && (
                                                        <span style={{ fontSize: '13px', color: '#64748b', marginTop: '2px', display: 'block' }}>
                                                            {formatLimit(feature.limits, feature.code)}
                                                        </span>
                                                    )}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
        </>
    );
}

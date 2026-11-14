import React from 'react';

export function HealAuraIcon({ size = 36, className = "" }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
        >
            <defs>
                <linearGradient id="haAuraGradBase" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#0EA5E9" />
                </linearGradient>
                <linearGradient id="haAuraPulse" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E0F2FE" />
                </linearGradient>
                <radialGradient id="haAuraRing" cx="50%" cy="50%" r="50%">
                    <stop offset="60%" stopColor="#38BDF8" stopOpacity="0" />
                    <stop offset="90%" stopColor="#38BDF8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.6" />
                </radialGradient>
                <filter id="haIconShadow" x="-15%" y="-15%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#2563EB" floodOpacity="0.28" />
                </filter>
            </defs>

            {/* Glowing Aura Ring Background */}
            <circle cx="24" cy="24" r="23" fill="url(#haAuraRing)" />

            {/* Rounded Medical Shield Base */}
            <rect
                x="6"
                y="6"
                width="36"
                height="36"
                rx="11"
                fill="url(#haAuraGradBase)"
                filter="url(#haIconShadow)"
            />

            {/* Subtle Minimal Medical Cross */}
            <path
                d="M24 13V35M13 24H35"
                stroke="#DBEAFE"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeOpacity="0.35"
            />

            {/* Dynamic Heartbeat / Life Pulse Line */}
            <path
                d="M14 24H18.5L21.5 16.5L26.5 31.5L29.5 24H34"
                stroke="url(#haAuraPulse)"
                strokeWidth="2.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Subtle Aura Energy Indicator Star / Dot */}
            <circle cx="34" cy="14" r="2.2" fill="#34D399" />
        </svg>
    );
}

export default function HealAuraLogo({ 
    size = "md", 
    variant = "light", 
    showTagline = false,
    className = "" 
}) {
    // Sizes
    const iconSizes = {
        sm: 28,
        md: 36,
        lg: 44,
        xl: 52
    };

    const textSizes = {
        sm: { title: "1.15rem", sub: "0.68rem" },
        md: { title: "1.45rem", sub: "0.75rem" },
        lg: { title: "1.75rem", sub: "0.85rem" },
        xl: { title: "2.1rem", sub: "0.95rem" }
    };

    const iconPx = iconSizes[size] || 36;
    const font = textSizes[size] || textSizes.md;

    // Variant colors: 'light' background vs 'dark' background
    const isDark = variant === "dark";
    const healColor = isDark ? "#FFFFFF" : "#0F172A";
    const auraColor = isDark ? "#38BDF8" : "#2563EB";
    const tagColor = isDark ? "#94A3B8" : "#64748B";

    return (
        <div 
            className={`healaura-brand d-inline-flex align-items-center ${className}`}
            style={{ textDecoration: 'none', userSelect: 'none' }}
        >
            <HealAuraIcon size={iconPx} />
            <div style={{ marginLeft: '10px', display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <div style={{ 
                    fontFamily: "'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif",
                    fontWeight: 800, 
                    fontSize: font.title, 
                    letterSpacing: '-0.03em',
                    display: 'flex',
                    alignItems: 'baseline'
                }}>
                    <span style={{ color: healColor }}>Heal</span>
                    <span style={{ color: auraColor }}>Aura</span>
                    <span style={{ 
                        display: 'inline-block', 
                        width: '5px', 
                        height: '5px', 
                        borderRadius: '50%', 
                        backgroundColor: '#10B981', 
                        marginLeft: '3px',
                        marginBottom: '2px',
                        boxShadow: '0 0 6px rgba(16, 185, 129, 0.6)'
                    }} />
                </div>
                {showTagline && (
                    <span style={{ 
                        fontFamily: "'Inter', sans-serif",
                        fontSize: font.sub, 
                        fontWeight: 500, 
                        color: tagColor,
                        letterSpacing: '0.02em',
                        marginTop: '2px'
                    }}>
                        Your Health. Our Priority.
                    </span>
                )}
            </div>
        </div>
    );
}

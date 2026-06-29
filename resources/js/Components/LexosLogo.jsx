import React from 'react';

/**
 * LexosLogo - Professional SVG logo for LEXOS
 * Depicts a stylized "L" intertwined with a legal scale/balance beam motif
 * Color variants: 'dark' (black on light), 'light' (white on dark), 'color' (emerald accent)
 */
export default function LexosLogo({ variant = 'dark', size = 'md', showWordmark = true, className = '' }) {
    const sizes = {
        xs: { icon: 20, text: 'text-sm' },
        sm: { icon: 28, text: 'text-base' },
        md: { icon: 36, text: 'text-xl' },
        lg: { icon: 48, text: 'text-2xl' },
        xl: { icon: 64, text: 'text-3xl' },
    };

    const s = sizes[size] || sizes.md;

    const colors = {
        dark: {
            bg: '#0f172a',
            accent: '#34d399',
            text: '#0f172a',
            subtext: '#64748b',
        },
        light: {
            bg: '#ffffff',
            accent: '#34d399',
            text: '#ffffff',
            subtext: '#94a3b8',
        },
        color: {
            bg: '#34d399',
            accent: '#0f172a',
            text: '#0f172a',
            subtext: '#475569',
        },
    };

    const c = colors[variant] || colors.dark;

    return (
        <div className={`flex items-center gap-2.5 ${className}`}>
            {/* Icon Mark */}
            <svg
                width={s.icon}
                height={s.icon}
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                {/* Background rounded square */}
                <rect width="48" height="48" rx="12" fill={c.bg} />

                {/* Balance beam - horizontal rod */}
                <rect x="8" y="20" width="32" height="2.5" rx="1.25" fill={c.accent} opacity="0.9" />

                {/* Center pillar */}
                <rect x="22.75" y="14" width="2.5" height="20" rx="1.25" fill={c.accent} />

                {/* Left scale pan */}
                <line x1="10" y1="21.25" x2="10" y2="30" stroke={c.accent} strokeWidth="2" strokeLinecap="round" />
                <path d="M6 30 Q10 33 14 30" stroke={c.accent} strokeWidth="2" fill="none" strokeLinecap="round" />

                {/* Right scale pan */}
                <line x1="38" y1="21.25" x2="38" y2="30" stroke={c.accent} strokeWidth="2" strokeLinecap="round" />
                <path d="M34 30 Q38 33 42 30" stroke={c.accent} strokeWidth="2" fill="none" strokeLinecap="round" />

                {/* "L" letterform embedded subtly */}
                <rect x="20" y="34" width="10" height="2" rx="1" fill={c.accent} opacity="0.7" />

                {/* Top finial of the pillar */}
                <circle cx="24" cy="13" r="2.5" fill={c.accent} />
            </svg>

            {/* Wordmark */}
            {showWordmark && (
                <div className="flex flex-col leading-none">
                    <span
                        className={`font-black tracking-tight leading-none ${s.text}`}
                        style={{ color: c.text, letterSpacing: '-0.02em' }}
                    >
                        LEXOS
                    </span>
                    <span
                        className="text-[9px] font-bold tracking-widest uppercase mt-0.5"
                        style={{ color: c.subtext }}
                    >
                        Legal Services
                    </span>
                </div>
            )}
        </div>
    );
}

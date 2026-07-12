import React from 'react';

/**
 * LexosLogo - Professional SVG logo for HnH Consulting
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
            {/* Icon Mark - Globe */}
            <svg
                width={s.icon}
                height={s.icon}
                viewBox="0 0 24 24"
                fill="none"
                stroke={c.accent}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
            </svg>

            {/* Wordmark */}
            {showWordmark && (
                <div className="flex flex-col leading-none">
                    <span
                        className={`font-black tracking-tight leading-none ${s.text}`}
                        style={{ color: c.text, letterSpacing: '-0.02em' }}
                    >
                        HnH Consulting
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

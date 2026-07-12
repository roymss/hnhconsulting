import React, { useContext } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout, { OrderContext } from '@/Layouts/PublicLayout';

// Icon Renderer helper
export const renderServiceIcon = (iconName) => {
    const classStr = "w-6 h-6 text-emerald-500 transition-colors group-hover:text-emerald-400";
    switch (iconName) {
        case 'building':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            );
        case 'document':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            );
        case 'user':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            );
        case 'users':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            );
        case 'clipboard':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
            );
        case 'receipt':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l2-2 4 4m0-7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            );
        case 'cog':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            );
        case 'shield-check':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.957 11.957 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            );
        case 'home':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            );
        case 'shield':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.957 11.957 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            );
        case 'lightbulb':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            );
        case 'star':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.243.588 1.81l-3.97 2.883a1 1 0 00-.364 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.971-2.883a1 1 0 00-1.18 0l-3.97 2.883c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.1c-.773-.567-.375-1.81.588-1.81h4.908a1 1 0 00.95-.69l1.519-4.674z" />
                </svg>
            );
        case 'package':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            );
        case 'globe':
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
            );
        default:
            return (
                <svg className={classStr} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
    }
};

export default function Index({ servicesByCategory }) {
    const { openOrderModal } = useContext(OrderContext);
    
    // Sort categories list dynamically
    const categoriesList = Object.keys(servicesByCategory);

    return (
        <PublicLayout>
            <Head title="Layanan Hukum & Legalitas Lengkap - HnH Consulting" />

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col gap-16">
                {/* Hero / Page Header */}
                <div className="text-center flex flex-col items-center gap-4 max-w-2xl mx-auto">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                        Solusi Legalitas Profesional
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                        Pilihan Layanan <br className="hidden md:inline" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Legalitas & Hukum</span>
                    </h1>
                    <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed">
                        Kami menyediakan layanan lengkap pendirian badan usaha, perizinan operasional, pendaftaran HAKI, hingga paket promosi sewa Virtual Office untuk mendukung kelancaran bisnis Anda.
                    </p>
                </div>

                {/* Categories Navigation Shortcuts */}
                <div className="flex flex-wrap justify-center items-center gap-3 border-b border-slate-200/60 pb-8">
                    {categoriesList.map((cat, idx) => (
                        <a
                            key={idx}
                            href={`#cat-${idx}`}
                            className="px-5 py-2.5 bg-white border border-slate-200 hover:border-black/50 text-slate-700 hover:text-black font-bold text-xs rounded-full transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)]"
                        >
                            {cat}
                        </a>
                    ))}
                </div>

                {/* Categories Sections */}
                <div className="flex flex-col gap-20">
                    {categoriesList.map((categoryName, idx) => {
                        const services = servicesByCategory[categoryName];
                        return (
                            <section
                                key={idx}
                                id={`cat-${idx}`}
                                className="flex flex-col gap-8 scroll-mt-28"
                            >
                                {/* Category Header */}
                                <div className="flex flex-col gap-2 border-l-4 border-emerald-500 pl-4">
                                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">{categoryName}</h2>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                                        Total {services.length} Layanan Legalitas
                                    </p>
                                </div>

                                {/* Services Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {services.map((service) => (
                                        <div
                                            key={service.id}
                                            className="bg-white border border-slate-200/80 p-6 md:p-8 rounded-3xl shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-md hover:border-black flex flex-col justify-between group transition-all duration-300"
                                        >
                                            <div className="flex flex-col gap-5">
                                                {/* Icon */}
                                                <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 transition-colors duration-300">
                                                    {renderServiceIcon(service.icon)}
                                                </div>

                                                {/* Details */}
                                                <div className="flex flex-col gap-2">
                                                    <div className="flex items-start justify-between gap-2.5">
                                                        <h3 className="font-extrabold text-slate-900 text-base leading-snug group-hover:text-emerald-600 transition-colors">
                                                            {service.name}
                                                        </h3>
                                                        {service.badge && (
                                                            <span className="px-2.5 py-0.5 text-[8px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-100/50 rounded-full flex-shrink-0">
                                                                {service.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                                        {service.description}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Pricing & CTA */}
                                            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                                                <div className="flex flex-col">
                                                    <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Mulai Dari</span>
                                                    <span className="text-sm font-black text-slate-900">{service.price || 'Hubungi Kami'}</span>
                                                </div>
                                                <button
                                                    onClick={() => openOrderModal(service.name)}
                                                    className="inline-flex items-center justify-center bg-black hover:bg-emerald-400 hover:text-black text-white font-bold text-xs px-5 py-3 rounded-full transition-all duration-300"
                                                >
                                                    Pilih Layanan
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </PublicLayout>
    );
}

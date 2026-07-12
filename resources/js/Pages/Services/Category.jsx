import React, { useContext } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout, { OrderContext } from '@/Layouts/PublicLayout';
import { renderServiceIcon } from './Index';

export default function Category({ services, category, allCategories }) {
    const { openOrderModal } = useContext(OrderContext);

    // Slug generator for URL category routing matching controller
    const getCategorySlug = (catName) => {
        const mapping = {
            'Badan Usaha': 'badan-usaha',
            'Perizinan': 'perizinan',
            'Lainnya': 'lainnya',
            'Special Packages': 'special-packages'
        };
        return mapping[catName] || encodeURIComponent(catName);
    };

    return (
        <PublicLayout>
            <Head title={`Layanan ${category} - HnH Consulting`} />

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16 flex flex-col gap-12">
                {/* Back Link */}
                <div>
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-black transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Semua Kategori Layanan
                    </Link>
                </div>

                {/* Grid layout containing category hero and sidebar filter list */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    
                    {/* Left Column: Category Hero & Services Grid */}
                    <div className="lg:col-span-9 flex flex-col gap-10">
                        {/* Category Hero Panel */}
                        <div className="bg-[#0a0f1e] text-white rounded-[32px] p-8 md:p-12 relative overflow-hidden border border-slate-800 shadow-md">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                            
                            <div className="relative z-10 flex flex-col gap-4 max-w-xl">
                                <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-[9px] uppercase tracking-wider rounded-full w-fit">
                                    Kategori Layanan
                                </span>
                                <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
                                    {category}
                                </h1>
                                <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium">
                                    Temukan legalitas, akta pendirian, perizinan khusus, perpajakan, dan kemudahan hukum terintegrasi lainnya di bawah kategori {category}.
                                </p>
                            </div>
                        </div>

                        {/* Services Grid */}
                        {services.length === 0 ? (
                            <div className="text-center py-20 bg-white border border-slate-200/60 rounded-3xl p-8 max-w-md mx-auto flex flex-col items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                                    </svg>
                                </div>
                                <h3 className="font-extrabold text-slate-800 text-base">Layanan Belum Tersedia</h3>
                                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                    Saat ini belum ada layanan yang terdaftar dalam kategori ini. Silakan hubungi konsultan kami untuk info lebih lanjut.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        )}
                    </div>

                    {/* Right Column: Sidebar Category Navigator */}
                    <aside className="lg:col-span-3 flex flex-col gap-6 sticky top-28">
                        <div className="bg-white border border-slate-200/80 p-6 rounded-3xl shadow-[0_4px_25px_rgba(0,0,0,0.01)] flex flex-col gap-4">
                            <h3 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider">Kategori Lainnya</h3>
                            <div className="h-0.5 w-8 bg-black rounded-full mb-1"></div>
                            
                            <div className="flex flex-col gap-1.5">
                                {allCategories.map((cat, idx) => {
                                    const isActive = cat === category;
                                    return (
                                        <Link
                                            key={idx}
                                            href={`/services/${getCategorySlug(cat)}`}
                                            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                                                isActive
                                                    ? 'bg-slate-900 text-white'
                                                    : 'text-slate-600 hover:bg-slate-50 hover:text-black'
                                            }`}
                                        >
                                            {cat}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Fast Consult Panel */}
                        <div className="bg-gradient-to-br from-emerald-950/10 to-transparent p-6 rounded-3xl border border-emerald-100 flex flex-col gap-4">
                            <h4 className="font-extrabold text-emerald-800 text-xs uppercase tracking-wider">Konsultasi Khusus</h4>
                            <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                                Tidak menemukan layanan yang Anda cari? Konsultasikan langsung via WA bersama analis hukum kami secara gratis.
                            </p>
                            <a
                                href="https://wa.me/6281286056398"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-center text-xs py-3 rounded-full transition-colors"
                            >
                                Chat via WhatsApp
                            </a>
                        </div>
                    </aside>

                </div>
            </div>
        </PublicLayout>
    );
}

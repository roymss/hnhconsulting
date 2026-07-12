import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Index({ articles, filters, categories }) {
    const [search, setSearch] = useState(filters.search || '');
    const [selectedCategory, setSelectedCategory] = useState(filters.category || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('articles.index'), { search, category: selectedCategory }, {
            preserveState: true,
            replace: true
        });
    };

    const handleCategorySelect = (categoryName) => {
        const newCat = selectedCategory === categoryName ? '' : categoryName;
        setSelectedCategory(newCat);
        router.get(route('articles.index'), { search, category: newCat }, {
            preserveState: true,
            replace: true
        });
    };

    return (
        <PublicLayout>
            <Head title="Artikel & Edukasi Hukum - HnH Consulting" />

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col gap-12">
                {/* Hero / Page Header */}
                <div className="text-center flex flex-col items-center gap-4 max-w-2xl mx-auto">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        HnH Consulting Knowledge Base
                    </span>
                    <h1 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                        Edukasi Hukum & <br className="hidden md:inline" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Legalitas Bisnis</span>
                    </h1>
                    <p className="text-sm md:text-base text-slate-500 font-medium leading-relaxed">
                        Temukan artikel, panduan praktis, dan update regulasi terbaru seputar pendirian PT, CV, perizinan usaha, perpajakan, hingga perlindungan merek.
                    </p>
                </div>

                {/* Search & Category Filter Section */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-200/60 pb-8">
                    {/* Category Filter list */}
                    <div className="flex flex-wrap items-center gap-2 self-start w-full md:w-auto">
                        <button
                            onClick={() => handleCategorySelect('')}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                                !selectedCategory
                                    ? 'bg-black text-white'
                                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
                            }`}
                        >
                            Semua
                        </button>
                        {categories.map((cat, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleCategorySelect(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-black text-white'
                                        : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="relative w-full md:w-80">
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari artikel..."
                            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 focus:border-slate-400 text-slate-800 rounded-full text-xs focus:outline-none placeholder-slate-400"
                        />
                        <button type="submit" className="absolute right-3.5 top-3 text-slate-400 hover:text-black">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                    </form>
                </div>

                {/* Articles Cards Grid */}
                {articles.data.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-8 max-w-md mx-auto flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-base">Tidak Ada Artikel</h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                            Belum ada artikel yang cocok dengan filter atau kata kunci yang Anda masukkan.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {articles.data.map((article) => (
                            <article
                                key={article.id}
                                className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.02)] overflow-hidden flex flex-col group hover:border-black/50 hover:shadow-md transition-all duration-300"
                            >
                                {/* Thumbnail */}
                                <Link href={route('articles.show', article.slug)} className="block relative overflow-hidden h-52 bg-slate-100 flex-shrink-0">
                                    {article.thumbnail ? (
                                        <img
                                            src={`/storage/${article.thumbnail}`}
                                            alt={article.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 text-white p-6 relative">
                                            {/* Geometric accent */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 pointer-events-none" />
                                            <span className="font-black text-xl tracking-tight text-emerald-400">HnH Consulting</span>
                                            <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mt-1">Legal Services</span>
                                        </div>
                                    )}
                                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-black font-bold text-[9px] uppercase tracking-wider rounded-full shadow-sm">
                                        {article.category}
                                    </span>
                                </Link>

                                {/* Content */}
                                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                                    <div className="flex flex-col gap-2.5">
                                        {/* Date & Author */}
                                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                            <span>
                                                {article.published_at
                                                    ? new Date(article.published_at).toLocaleDateString('id-ID', {
                                                          day: '2-digit',
                                                          month: 'short',
                                                          year: 'numeric',
                                                      })
                                                    : 'Baru'}
                                            </span>
                                            <span>·</span>
                                            <span>Oleh {article.author?.name || 'Tim Hukum'}</span>
                                        </div>

                                        <Link href={route('articles.show', article.slug)}>
                                            <h3 className="font-black text-slate-900 text-lg leading-tight group-hover:text-emerald-600 transition-colors">
                                                {article.title}
                                            </h3>
                                        </Link>

                                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                            {article.excerpt || (article.body.substring(0, 120) + '...')}
                                        </p>
                                    </div>

                                    <Link
                                        href={route('articles.show', article.slug)}
                                        className="inline-flex items-center gap-1 text-xs font-bold text-black group-hover:text-emerald-500 transition-colors self-start mt-auto"
                                    >
                                        Baca Selengkapnya
                                        <svg className="w-3.5 h-3.5 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {articles.last_page > 1 && (
                    <div className="flex items-center justify-center gap-1.5 mt-8 border-t border-slate-200/60 pt-8">
                        {articles.links.map((link, idx) => (
                            <Link
                                key={idx}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                disabled={!link.url}
                                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                                    link.active
                                        ? 'bg-black text-white'
                                        : link.url
                                        ? 'bg-white border border-slate-200 text-slate-600 hover:border-slate-400'
                                        : 'text-slate-400 cursor-not-allowed opacity-50'
                                }`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}

import React, { useContext } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout, { OrderContext } from '@/Layouts/PublicLayout';

export default function Show({ article, relatedArticles }) {
    const { openOrderModal } = useContext(OrderContext);

    return (
        <PublicLayout>
            <Head title={`${article.title} - HnH Consulting`} />

            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                {/* Back button */}
                <div className="mb-8">
                    <Link
                        href="/articles"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-black transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali ke Blog & Artikel
                    </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Main Content (Left Column) */}
                    <article className="lg:col-span-8 flex flex-col gap-6">
                        {/* Header details */}
                        <div className="flex flex-col gap-4">
                            <span className="px-3 py-1 bg-emerald-50 border border-emerald-100 text-emerald-800 font-bold text-[9px] uppercase tracking-wider rounded-full w-fit">
                                {article.category}
                            </span>
                            <h1 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                                {article.title}
                            </h1>
                            <div className="flex items-center gap-2.5 text-xs text-slate-400 font-bold uppercase tracking-wider">
                                <span>Oleh {article.author?.name || 'Tim Hukum HnH Consulting'}</span>
                                <span>·</span>
                                <span>
                                    {article.published_at
                                        ? new Date(article.published_at).toLocaleDateString('id-ID', {
                                              day: '2-digit',
                                              month: 'long',
                                              year: 'numeric',
                                          })
                                        : 'Baru'}
                                </span>
                            </div>
                        </div>

                        {/* Article Banner image */}
                        <div className="h-[280px] md:h-[450px] w-full rounded-[32px] overflow-hidden bg-slate-900 border border-slate-200/50 shadow-inner relative flex items-center justify-center">
                            {article.thumbnail ? (
                                <img
                                    src={`/storage/${article.thumbnail}`}
                                    alt={article.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] to-black flex flex-col items-center justify-center text-white">
                                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent pointer-events-none" />
                                    <span className="font-black text-3xl tracking-tight text-emerald-400">HnH Consulting</span>
                                    <span className="text-xs uppercase font-bold text-slate-500 tracking-widest mt-1.5">Legal Services</span>
                                </div>
                            )}
                        </div>

                        {/* Article body content */}
                        <div className="text-slate-600 text-sm md:text-base leading-relaxed font-medium space-y-6 pt-4 max-w-none prose prose-slate">
                            {article.body.split('\n\n').map((para, idx) => (
                                <p key={idx}>{para}</p>
                            ))}
                        </div>

                        {/* Call to action at bottom */}
                        <div className="mt-12 bg-gradient-to-br from-slate-900 to-black text-white p-8 md:p-10 rounded-[32px] border border-slate-800 shadow-md relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#10b981_10%,transparent_100%)] pointer-events-none opacity-20"></div>
                            <div className="flex flex-col gap-1.5 relative z-10">
                                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Konsultasi Bisnis Gratis</span>
                                <h3 className="text-lg font-black text-white leading-tight">Butuh Bantuan Legalitas Usaha Anda?</h3>
                                <p className="text-xs text-slate-400 font-medium">Konsultasikan kebutuhan pendirian PT, CV, atau Merek Anda secara gratis bersama tim hukum kami.</p>
                            </div>
                            <button
                                onClick={() => openOrderModal(`Konsultasi Artikel: ${article.title}`)}
                                className="bg-emerald-400 hover:bg-white text-black font-bold text-xs px-6 py-3.5 rounded-full transition-all duration-300 relative z-10 shadow-lg shadow-emerald-400/10 flex-shrink-0"
                            >
                                Hubungi Konsultan Sekarang
                            </button>
                        </div>
                    </article>

                    {/* Related Articles (Right Column) */}
                    <aside className="lg:col-span-4 flex flex-col gap-8 sticky top-28">
                        {/* Side card info */}
                        <div className="bg-[#0a0f1e] text-white p-6 rounded-[24px] border border-slate-800 flex flex-col gap-4 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl" />
                            <h4 className="font-extrabold text-sm uppercase tracking-wider text-emerald-400">Platform Hukum Digital</h4>
                            <p className="text-xs text-slate-400 leading-relaxed font-medium">
                                HnH Consulting membantu mendirikan badan usaha & perizinan dengan proses digital, harga transparan, dan garansi uang kembali.
                            </p>
                            <button
                                onClick={() => openOrderModal('Konsultasi Cepat Sidebar')}
                                className="w-full bg-white text-black hover:bg-emerald-400 font-bold text-xs py-3 rounded-full transition-colors mt-2"
                            >
                                Mulai Sekarang
                            </button>
                        </div>

                        {/* Related articles panel */}
                        <div className="flex flex-col gap-4">
                            <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">Artikel Terkait</h3>
                            <div className="h-0.5 w-10 bg-black rounded-full mb-2"></div>
                            
                            {relatedArticles.length === 0 ? (
                                <p className="text-xs text-slate-500 font-medium">Tidak ada artikel terkait dalam kategori ini.</p>
                            ) : (
                                <div className="flex flex-col gap-5">
                                    {relatedArticles.map((rel) => (
                                        <div key={rel.id} className="flex gap-4 group">
                                            {/* Thumbnail thumbnail small */}
                                            <Link href={route('articles.show', rel.slug)} className="block w-20 h-16 rounded-xl bg-slate-900 border border-slate-200 overflow-hidden flex-shrink-0 relative">
                                                {rel.thumbnail ? (
                                                    <img
                                                        src={`/storage/${rel.thumbnail}`}
                                                        alt={rel.title}
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-white bg-slate-950 text-[9px] font-black">
                                                        LX
                                                    </div>
                                                )}
                                            </Link>
                                            
                                            {/* Info */}
                                            <div className="flex flex-col gap-1.5 justify-center">
                                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{rel.category}</span>
                                                <Link href={route('articles.show', rel.slug)} className="font-bold text-slate-800 text-xs leading-snug group-hover:text-emerald-500 transition-colors line-clamp-2">
                                                    {rel.title}
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </PublicLayout>
    );
}

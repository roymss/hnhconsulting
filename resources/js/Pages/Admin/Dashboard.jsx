import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Dashboard({ stats, recentArticles, recentServices }) {
    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    Dashboard Overview
                </h1>
            }
        >
            <Head title="Admin Dashboard" />

            <div className="flex flex-col gap-8">
                {/* Welcome Hero */}
                <div className="bg-gradient-to-br from-emerald-950/20 via-slate-900 to-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex flex-col gap-2">
                            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Administrator Portal</span>
                            <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">Selamat Datang Kembali!</h2>
                            <p className="text-xs md:text-sm text-slate-400 font-medium max-w-xl">
                                Kelola artikel hukum, berita, dan layanan legalitas HnH Consulting melalui dasbor manajemen ini.
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                href={route('admin.articles.create')}
                                className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-full transition-all duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                                Tulis Artikel
                            </Link>
                            <Link
                                href={route('admin.services.create')}
                                className="inline-flex items-center justify-center gap-2 border border-slate-800 hover:border-slate-700 bg-slate-900/50 hover:bg-slate-900 text-white font-bold text-xs px-5 py-3 rounded-full transition-all duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                </svg>
                                Tambah Layanan
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Stat Card 1 */}
                    <div className="bg-[#0a0f1e] border border-slate-800/80 rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Total Artikel</span>
                            <span className="text-3xl font-black text-white mt-1">{stats.totalArticles}</span>
                            <span className="text-[10px] text-slate-400 font-medium">Draft & terpublikasi</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center text-slate-300">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                    </div>

                    {/* Stat Card 2 */}
                    <div className="bg-[#0a0f1e] border border-slate-800/80 rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wide">Published</span>
                            <span className="text-3xl font-black text-white mt-1">{stats.publishedArticles}</span>
                            <span className="text-[10px] text-slate-400 font-medium">Tampil di publik</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                    </div>

                    {/* Stat Card 3 */}
                    <div className="bg-[#0a0f1e] border border-slate-800/80 rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-amber-400 uppercase tracking-wide">Draft</span>
                            <span className="text-3xl font-black text-white mt-1">{stats.draftArticles}</span>
                            <span className="text-[10px] text-slate-400 font-medium">Belum dipublish</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </div>
                    </div>

                    {/* Stat Card 4 */}
                    <div className="bg-[#0a0f1e] border border-slate-800/80 rounded-2xl p-6 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                        <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-blue-400 uppercase tracking-wide">Layanan Aktif</span>
                            <span className="text-3xl font-black text-white mt-1">{stats.totalServices}</span>
                            <span className="text-[10px] text-slate-400 font-medium">{stats.featuredServices} Featured</span>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Dashboard Data Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Recent Articles Table */}
                    <div className="lg:col-span-7 bg-[#0a0f1e] border border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center justify-between">
                            <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Artikel Terbaru</h3>
                            <Link href={route('admin.articles.index')} className="text-xs font-bold text-emerald-400 hover:text-emerald-300">
                                Lihat Semua →
                            </Link>
                        </div>
                        <div className="flex-1 overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-800/60 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                                        <th className="px-6 py-4">Judul</th>
                                        <th className="px-6 py-4">Kategori</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800/30 text-xs font-medium">
                                    {recentArticles.length === 0 ? (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-10 text-center text-slate-500 font-semibold">
                                                Belum ada artikel. Mulai menulis sekarang!
                                            </td>
                                        </tr>
                                    ) : (
                                        recentArticles.map((article) => (
                                            <tr key={article.id} className="hover:bg-slate-900/20 text-slate-300">
                                                <td className="px-6 py-4 font-bold text-white max-w-[200px] truncate">
                                                    {article.title}
                                                </td>
                                                <td className="px-6 py-4 text-slate-400">
                                                    {article.category}
                                                </td>
                                                <td className="px-6 py-4">
                                                    {article.is_published ? (
                                                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                            Published
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700">
                                                            Draft
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <Link 
                                                        href={route('admin.articles.edit', article.id)}
                                                        className="text-xs font-bold text-emerald-400 hover:text-emerald-300"
                                                    >
                                                        Edit
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Services List */}
                    <div className="lg:col-span-5 bg-[#0a0f1e] border border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                        <div className="px-6 py-5 border-b border-slate-800/60 flex items-center justify-between">
                            <h3 className="font-extrabold text-sm text-white uppercase tracking-wider">Layanan Terkini</h3>
                            <Link href={route('admin.services.index')} className="text-xs font-bold text-emerald-400 hover:text-emerald-300">
                                Lihat Semua →
                            </Link>
                        </div>
                        <div className="flex-1 p-6 flex flex-col gap-4">
                            {recentServices.length === 0 ? (
                                <div className="text-center py-10 text-slate-500 font-semibold text-xs">
                                    Belum ada layanan yang ditambahkan.
                                </div>
                            ) : (
                                recentServices.map((service) => (
                                    <div key={service.id} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800/60 bg-slate-900/30">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs font-bold text-white leading-snug">{service.name}</span>
                                            <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">{service.category}</span>
                                        </div>
                                        <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                            <span className="text-xs font-bold text-emerald-400">{service.price || 'Gratis/Nego'}</span>
                                            {service.is_featured && (
                                                <span className="px-1.5 py-0.2 bg-blue-500/10 text-blue-400 text-[8px] font-bold rounded uppercase tracking-wider">
                                                    Featured
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

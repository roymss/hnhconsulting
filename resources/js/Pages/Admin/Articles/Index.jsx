import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Index({ articles, filters, categories }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || '');
    const [category, setCategory] = useState(filters.category || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.articles.index'), { search, status, category }, {
            preserveState: true,
            replace: true
        });
    };

    const handleFilterChange = (field, value) => {
        const newFilters = { search, status, category, [field]: value };
        if (field === 'status') setStatus(value);
        if (field === 'category') setCategory(value);

        router.get(route('admin.articles.index'), newFilters, {
            preserveState: true,
            replace: true
        });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
            router.delete(route('admin.articles.destroy', id));
        }
    };

    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    Kelola Artikel
                </h1>
            }
        >
            <Head title="Kelola Artikel - Admin Dashboard" />

            <div className="flex flex-col gap-6">
                {/* Header Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-bold text-white">Daftar Artikel ({articles.total})</h2>
                        <p className="text-xs text-slate-400 font-medium">Buat, ubah, atau hapus konten blog/artikel hukum di HnH Consulting.</p>
                    </div>
                    <Link
                        href={route('admin.articles.create')}
                        className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-full transition-all duration-200 self-start sm:self-auto"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Tulis Artikel Baru
                    </Link>
                </div>

                {/* Flash Messages */}
                {flash?.success && (
                    <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-xs font-bold flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {flash.success}
                    </div>
                )}

                {/* Filter and Search Bar */}
                <div className="bg-[#0a0f1e] border border-slate-800 rounded-2xl p-5 shadow-sm">
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari judul..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-xs placeholder-slate-500 focus:outline-none"
                            />
                            <svg className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        {/* Status Filter */}
                        <select
                            value={status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            className="px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-xs focus:outline-none"
                        >
                            <option value="">Semua Status</option>
                            <option value="published">Published</option>
                            <option value="draft">Draft</option>
                        </select>

                        {/* Category Filter */}
                        <select
                            value={category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                            className="px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-xs focus:outline-none"
                        >
                            <option value="">Semua Kategori</option>
                            {categories.map((cat, idx) => (
                                <option key={idx} value={cat}>{cat}</option>
                            ))}
                        </select>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all duration-200"
                        >
                            Cari & Terapkan
                        </button>
                    </form>
                </div>

                {/* Table Card */}
                <div className="bg-[#0a0f1e] border border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-800/60 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-950/20">
                                    <th className="px-6 py-4">Thumbnail</th>
                                    <th className="px-6 py-4">Judul</th>
                                    <th className="px-6 py-4">Kategori</th>
                                    <th className="px-6 py-4">Penulis</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Tanggal Publish</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/30 text-xs font-medium">
                                {articles.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-12 text-center text-slate-500 font-semibold">
                                            Tidak ditemukan artikel.
                                        </td>
                                    </tr>
                                ) : (
                                    articles.data.map((article) => (
                                        <tr key={article.id} className="hover:bg-slate-900/20 text-slate-300">
                                            <td className="px-6 py-4">
                                                {article.thumbnail ? (
                                                    <img
                                                        src={`/storage/${article.thumbnail}`}
                                                        alt={article.title}
                                                        className="w-12 h-10 object-cover rounded-lg border border-slate-800"
                                                    />
                                                ) : (
                                                    <div className="w-12 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-500 text-[10px] font-bold">
                                                        NO IMG
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 font-bold text-white max-w-[200px] truncate">
                                                {article.title}
                                            </td>
                                            <td className="px-6 py-4 text-slate-400">
                                                {article.category}
                                            </td>
                                            <td className="px-6 py-4 text-slate-400">
                                                {article.author?.name || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4">
                                                {article.is_published ? (
                                                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        Published
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700">
                                                        Draft
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-slate-500">
                                                {article.published_at
                                                    ? new Date(article.published_at).toLocaleDateString('id-ID', {
                                                          day: '2-digit',
                                                          month: 'short',
                                                          year: 'numeric',
                                                      })
                                                    : '-'}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-3.5">
                                                    <Link
                                                        href={route('admin.articles.edit', article.id)}
                                                        className="text-xs font-bold text-emerald-400 hover:text-emerald-300"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(article.id)}
                                                        className="text-xs font-bold text-rose-400 hover:text-rose-300 focus:outline-none"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {articles.last_page > 1 && (
                        <div className="px-6 py-5 border-t border-slate-800/60 flex items-center justify-between bg-slate-950/10">
                            <span className="text-[11px] text-slate-500 font-bold">
                                Menampilkan {articles.from} - {articles.to} dari {articles.total} artikel
                            </span>
                            <div className="flex items-center gap-1.5">
                                {articles.links.map((link, idx) => (
                                    <Link
                                        key={idx}
                                        href={link.url || '#'}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        disabled={!link.url}
                                        className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold tracking-wider transition-all duration-200 ${
                                            link.active
                                                ? 'bg-emerald-500 text-slate-950'
                                                : link.url
                                                ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                                                : 'text-slate-600 cursor-not-allowed opacity-50'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}

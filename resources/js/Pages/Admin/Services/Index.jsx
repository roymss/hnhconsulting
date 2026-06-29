import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Index({ services, filters, categories }) {
    const { flash } = usePage().props;
    const [search, setSearch] = useState(filters.search || '');
    const [category, setCategory] = useState(filters.category || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.services.index'), { search, category }, {
            preserveState: true,
            replace: true
        });
    };

    const handleFilterChange = (field, value) => {
        const newFilters = { search, category, [field]: value };
        if (field === 'category') setCategory(value);

        router.get(route('admin.services.index'), newFilters, {
            preserveState: true,
            replace: true
        });
    };

    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus layanan ini?')) {
            router.delete(route('admin.services.destroy', id));
        }
    };

    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    Kelola Layanan
                </h1>
            }
        >
            <Head title="Kelola Layanan - Admin Dashboard" />

            <div className="flex flex-col gap-6">
                {/* Header Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col gap-1">
                        <h2 className="text-lg font-bold text-white">Daftar Layanan ({services.total})</h2>
                        <p className="text-xs text-slate-400 font-medium">Atur layanan legalitas dan harga paket yang ditampilkan di website.</p>
                    </div>
                    <Link
                        href={route('admin.services.create')}
                        className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs px-5 py-3 rounded-full transition-all duration-200 self-start sm:self-auto"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                        Tambah Layanan Baru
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
                    <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari nama layanan..."
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-xs placeholder-slate-500 focus:outline-none"
                            />
                            <svg className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>

                        {/* Category Filter */}
                        <select
                            value={category}
                            onChange={(e) => handleFilterChange('category', e.target.value)}
                            className="px-4 py-2.5 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-xs focus:outline-none"
                        >
                            <option value="">Semua Kategori</option>
                            <option value="Badan Usaha">Badan Usaha</option>
                            <option value="Perizinan">Perizinan</option>
                            <option value="Lainnya">Lainnya</option>
                            <option value="Special Packages">Special Packages</option>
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
                                    <th className="px-6 py-4">Icon</th>
                                    <th className="px-6 py-4">Nama Layanan</th>
                                    <th className="px-6 py-4">Kategori</th>
                                    <th className="px-6 py-4">Mulai Dari (Harga)</th>
                                    <th className="px-6 py-4">Badge</th>
                                    <th className="px-6 py-4">Featured</th>
                                    <th className="px-6 py-4">Urutan</th>
                                    <th className="px-6 py-4 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/30 text-xs font-medium">
                                {services.data.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="px-6 py-12 text-center text-slate-500 font-semibold">
                                            Tidak ditemukan layanan.
                                        </td>
                                    </tr>
                                ) : (
                                    services.data.map((service) => (
                                        <tr key={service.id} className="hover:bg-slate-900/20 text-slate-300">
                                            <td className="px-6 py-4">
                                                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 font-bold uppercase text-[10px]">
                                                    {service.icon?.substring(0, 3) || 'SRV'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-bold text-white max-w-[200px] truncate">
                                                {service.name}
                                            </td>
                                            <td className="px-6 py-4 text-slate-400">
                                                <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-900 text-slate-400 border border-slate-800">
                                                    {service.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-emerald-400 font-bold">
                                                {service.price || 'Nego'}
                                            </td>
                                            <td className="px-6 py-4">
                                                {service.badge ? (
                                                    <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        {service.badge}
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-600">-</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                {service.is_featured ? (
                                                    <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                                                        YA
                                                    </span>
                                                ) : (
                                                    <span className="text-slate-600">Tidak</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-slate-500 font-bold">
                                                {service.sort_order}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-3.5">
                                                    <Link
                                                        href={route('admin.services.edit', service.id)}
                                                        className="text-xs font-bold text-emerald-400 hover:text-emerald-300"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(service.id)}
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
                    {services.last_page > 1 && (
                        <div className="px-6 py-5 border-t border-slate-800/60 flex items-center justify-between bg-slate-950/10">
                            <span className="text-[11px] text-slate-500 font-bold">
                                Menampilkan {services.from} - {services.to} dari {services.total} layanan
                            </span>
                            <div className="flex items-center gap-1.5">
                                {services.links.map((link, idx) => (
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

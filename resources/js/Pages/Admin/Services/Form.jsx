import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Form({ service }) {
    const isEdit = !!service;
    const { data, setData, post, put, processing, errors } = useForm({
        name: service?.name || '',
        description: service?.description || '',
        icon: service?.icon || 'document',
        category: service?.category || 'Badan Usaha',
        price: service?.price || '',
        badge: service?.badge || '',
        is_featured: service?.is_featured || false,
        sort_order: service?.sort_order || 0,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(route('admin.services.update', service.id));
        } else {
            post(route('admin.services.store'));
        }
    };

    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    {isEdit ? 'Edit Layanan' : 'Tambah Layanan Baru'}
                </h1>
            }
        >
            <Head title={`${isEdit ? 'Edit Layanan' : 'Tambah Layanan'} - Admin Dashboard`} />

            <div className="max-w-3xl mx-auto flex flex-col gap-6">
                {/* Back link */}
                <div>
                    <Link
                        href={route('admin.services.index')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali ke Daftar Layanan
                    </Link>
                </div>

                <div className="bg-[#0a0f1e] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        {/* Service Name */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Nama Layanan / Paket</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Pendirian PT (Perseroan Terbatas)"
                                className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-sm focus:outline-none placeholder-slate-600"
                                required
                            />
                            {errors.name && <span className="text-xs text-rose-500 font-bold">{errors.name}</span>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Category Select */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Kategori Menu</label>
                                <select
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-sm focus:outline-none"
                                >
                                    <option value="Badan Usaha">Badan Usaha</option>
                                    <option value="Perizinan">Perizinan</option>
                                    <option value="Lainnya">Lainnya</option>
                                    <option value="Special Packages">Special Packages</option>
                                </select>
                                {errors.category && <span className="text-xs text-rose-500 font-bold">{errors.category}</span>}
                            </div>

                            {/* Icon Name */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Icon (Identifier)</label>
                                <select
                                    value={data.icon}
                                    onChange={(e) => setData('icon', e.target.value)}
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-sm focus:outline-none"
                                >
                                    <option value="building">Building (🏢)</option>
                                    <option value="document">Document (📋)</option>
                                    <option value="user">User (👤)</option>
                                    <option value="users">Users (👥)</option>
                                    <option value="clipboard">Clipboard (📑)</option>
                                    <option value="receipt">Receipt (📊)</option>
                                    <option value="cog">Cog (⚙️)</option>
                                    <option value="shield">Shield (🛡️)</option>
                                    <option value="home">Home (🏙️)</option>
                                    <option value="star">Star (⭐)</option>
                                    <option value="globe">Globe (🌐)</option>
                                    <option value="package">Package (📦)</option>
                                </select>
                                {errors.icon && <span className="text-xs text-rose-500 font-bold">{errors.icon}</span>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Price */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Mulai Dari (Harga Terendah)</label>
                                <input
                                    type="text"
                                    value={data.price}
                                    onChange={(e) => setData('price', e.target.value)}
                                    placeholder="Contoh: Rp 3.900.000 atau Rp 2.700.000 / tahun"
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-sm focus:outline-none placeholder-slate-600"
                                />
                                {errors.price && <span className="text-xs text-rose-500 font-bold">{errors.price}</span>}
                            </div>

                            {/* Badge */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Badge Label (Opsional)</label>
                                <input
                                    type="text"
                                    value={data.badge}
                                    onChange={(e) => setData('badge', e.target.value)}
                                    placeholder="Contoh: Populer, Hemat 40%, Proteksi Aman"
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-sm focus:outline-none placeholder-slate-600"
                                />
                                {errors.badge && <span className="text-xs text-rose-500 font-bold">{errors.badge}</span>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Sort Order */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Urutan Tampil (Sort Order)</label>
                                <input
                                    type="number"
                                    value={data.sort_order}
                                    onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                    placeholder="Contoh: 1, 2, 3 (Urutan terkecil tampil pertama)"
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-sm focus:outline-none placeholder-slate-600"
                                />
                                {errors.sort_order && <span className="text-xs text-rose-500 font-bold">{errors.sort_order}</span>}
                            </div>

                            {/* Featured Switch */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Featured Service</label>
                                <div className="flex items-center gap-3 h-full">
                                    <button
                                        type="button"
                                        onClick={() => setData('is_featured', !data.is_featured)}
                                        className={`w-12 h-6 flex items-center rounded-full p-1 duration-300 cursor-pointer ${
                                            data.is_featured ? 'bg-emerald-500' : 'bg-slate-800'
                                        }`}
                                    >
                                        <div
                                            className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${
                                                data.is_featured ? 'translate-x-6' : 'translate-x-0'
                                            }`}
                                        />
                                    </button>
                                    <span className="text-xs font-bold text-slate-300">
                                        {data.is_featured ? 'Tampilkan di Layanan Utama Beranda' : 'Sembunyikan dari Beranda Utama'}
                                    </span>
                                </div>
                                {errors.is_featured && <span className="text-xs text-rose-500 font-bold">{errors.is_featured}</span>}
                            </div>
                        </div>

                        {/* Description input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Deskripsi Singkat Layanan</label>
                            <textarea
                                rows={4}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Jelaskan secara singkat apa saja yang didapatkan klien dari layanan ini."
                                className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-xs focus:outline-none placeholder-slate-600 resize-none"
                                maxLength="1000"
                            />
                            {errors.description && <span className="text-xs text-rose-500 font-bold">{errors.description}</span>}
                        </div>

                        {/* Submit Button */}
                        <div className="flex items-center gap-3.5 pt-4 border-t border-slate-800/60 justify-end">
                            <Link
                                href={route('admin.services.index')}
                                className="px-5 py-3 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-full text-xs font-bold transition-all duration-200"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-xs px-8 py-3 rounded-full transition-all duration-200"
                            >
                                {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Layanan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}

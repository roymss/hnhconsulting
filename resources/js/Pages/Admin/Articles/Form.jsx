import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Form({ article }) {
    const isEdit = !!article;
    const { data, setData, post, put, processing, errors } = useForm({
        title: article?.title || '',
        category: article?.category || 'Umum',
        excerpt: article?.excerpt || '',
        body: article?.body || '',
        is_published: article?.is_published || false,
        thumbnail: null,
        _method: isEdit ? 'PUT' : 'POST', // For Laravel file upload on update
    });

    const [thumbnailPreview, setThumbnailPreview] = useState(
        article?.thumbnail ? `/storage/${article.thumbnail}` : null
    );

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('thumbnail', file);
            setThumbnailPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Since Laravel doesn't support multipart/form-data natively with PUT requests,
        // we send a POST request with `_method: 'PUT'` in the form data.
        if (isEdit) {
            post(route('admin.articles.update', article.id));
        } else {
            post(route('admin.articles.store'));
        }
    };

    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    {isEdit ? 'Edit Artikel' : 'Tulis Artikel Baru'}
                </h1>
            }
        >
            <Head title={`${isEdit ? 'Edit Artikel' : 'Tulis Artikel'} - Admin Dashboard`} />

            <div className="max-w-4xl mx-auto flex flex-col gap-6">
                {/* Back link */}
                <div>
                    <Link
                        href={route('admin.articles.index')}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Kembali ke Daftar Artikel
                    </Link>
                </div>

                <div className="bg-[#0a0f1e] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                        {/* Title input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Judul Artikel</label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="Contoh: Mengenal Aspek Legalitas Pendirian PT di Indonesia"
                                className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-sm focus:outline-none placeholder-slate-600"
                                required
                            />
                            {errors.title && <span className="text-xs text-rose-500 font-bold">{errors.title}</span>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Category input */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Kategori</label>
                                <select
                                    value={data.category}
                                    onChange={(e) => setData('category', e.target.value)}
                                    className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-slate-300 focus:text-white rounded-xl text-sm focus:outline-none"
                                >
                                    <option value="Umum">Umum</option>
                                    <option value="Legalitas">Legalitas</option>
                                    <option value="Perpajakan">Perpajakan</option>
                                    <option value="Bisnis & Startup">Bisnis & Startup</option>
                                    <option value="Hukum Pidana & Perdata">Hukum Pidana & Perdata</option>
                                </select>
                                {errors.category && <span className="text-xs text-rose-500 font-bold">{errors.category}</span>}
                            </div>

                            {/* Publish Switch */}
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-slate-300">Status Publikasi</label>
                                <div className="flex items-center gap-3 h-full">
                                    <button
                                        type="button"
                                        onClick={() => setData('is_published', !data.is_published)}
                                        className={`w-12 h-6 flex items-center rounded-full p-1 duration-300 cursor-pointer ${
                                            data.is_published ? 'bg-emerald-500' : 'bg-slate-800'
                                        }`}
                                    >
                                        <div
                                            className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ${
                                                data.is_published ? 'translate-x-6' : 'translate-x-0'
                                            }`}
                                        />
                                    </button>
                                    <span className="text-xs font-bold text-slate-300">
                                        {data.is_published ? 'Published (Tampil di website)' : 'Draft (Simpan internal)'}
                                    </span>
                                </div>
                                {errors.is_published && <span className="text-xs text-rose-500 font-bold">{errors.is_published}</span>}
                            </div>
                        </div>

                        {/* Thumbnail Upload */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Gambar/Thumbnail</label>
                            <div className="flex flex-col md:flex-row items-center gap-5 p-4 bg-slate-950/40 border border-slate-800/80 rounded-2xl">
                                {thumbnailPreview ? (
                                    <img
                                        src={thumbnailPreview}
                                        alt="Preview"
                                        className="w-32 h-20 object-cover rounded-xl border border-slate-800 flex-shrink-0"
                                    />
                                ) : (
                                    <div className="w-32 h-20 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600 text-xs font-bold flex-shrink-0">
                                        No Image
                                    </div>
                                )}
                                <div className="flex flex-col gap-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleThumbnailChange}
                                        className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-white hover:file:bg-slate-700 file:cursor-pointer cursor-pointer"
                                    />
                                    <span className="text-[10px] text-slate-500">Maks. 2MB. Format: JPG, PNG, WEBP.</span>
                                </div>
                            </div>
                            {errors.thumbnail && <span className="text-xs text-rose-500 font-bold">{errors.thumbnail}</span>}
                        </div>

                        {/* Excerpt input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Ringkasan Singkat (Excerpt)</label>
                            <textarea
                                rows={2}
                                value={data.excerpt}
                                onChange={(e) => setData('excerpt', e.target.value)}
                                placeholder="Tuliskan ringkasan singkat isi artikel (maksimal 250 karakter) untuk deskripsi di halaman depan."
                                className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-xs focus:outline-none placeholder-slate-600 resize-none"
                                maxLength="250"
                            />
                            {errors.excerpt && <span className="text-xs text-rose-500 font-bold">{errors.excerpt}</span>}
                        </div>

                        {/* Body input */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-slate-300">Isi Konten Artikel</label>
                            <textarea
                                rows={12}
                                value={data.body}
                                onChange={(e) => setData('body', e.target.value)}
                                placeholder="Tulis artikel lengkap di sini. Gunakan spasi paragraf dengan rapi."
                                className="px-4 py-3 bg-slate-900 border border-slate-800 focus:border-slate-700 text-white rounded-xl text-xs focus:outline-none placeholder-slate-600"
                                required
                            />
                            {errors.body && <span className="text-xs text-rose-500 font-bold">{errors.body}</span>}
                        </div>

                        {/* Submit Button */}
                        <div className="flex items-center gap-3.5 pt-4 border-t border-slate-800/60 justify-end">
                            <Link
                                href={route('admin.articles.index')}
                                className="px-5 py-3 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white rounded-full text-xs font-bold transition-all duration-200"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-xs px-8 py-3 rounded-full transition-all duration-200"
                            >
                                {processing ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Publish Artikel'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}

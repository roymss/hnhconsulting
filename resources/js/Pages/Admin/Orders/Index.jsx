import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import React from 'react';

export default function Index({ auth }) {
    const { orders } = usePage().props;

    return (
        <AdminLayout
            header={
                <h1 className="text-xl font-bold text-white leading-tight">
                    Pesanan Layanan
                </h1>
            }
        >
            <Head title="Pesanan Layanan" />

            <div className="flex flex-col gap-8">
                <div className="bg-[#0a0f1e] border border-slate-800/80 rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                    <div className="p-6 border-b border-slate-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-lg font-bold text-white">Daftar Pesanan</h2>
                            <p className="text-xs text-slate-400">Total pesanan masuk: {orders.total}</p>
                        </div>
                    </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-800">
                                <thead className="bg-slate-900/50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">ID Pesanan</th>
                                        <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nama Klien</th>
                                        <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Perusahaan</th>
                                        <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Layanan</th>
                                        <th className="px-6 py-3 text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tanggal</th>
                                        <th className="px-6 py-3 text-center text-[10px] font-bold text-slate-400 uppercase tracking-wider">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-800 bg-[#0a0f1e]">
                                    {orders.data && orders.data.length > 0 ? (
                                        orders.data.map((order) => (
                                            <tr key={order.id} className="hover:bg-slate-800/30 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
                                                    {order.order_id}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                                                    <div className="font-bold text-white">{order.client_name}</div>
                                                    <div className="text-xs">{order.client_email}</div>
                                                    <div className="text-xs">{order.client_phone}</div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-slate-400">
                                                    <div className="font-bold text-white">{order.business_name}</div>
                                                    <div className="text-xs truncate max-w-xs" title={order.business_desc}>
                                                        {order.business_desc || '-'}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span className="px-2.5 py-1 inline-flex text-[10px] leading-4 font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                                        {order.selected_service}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400">
                                                    {new Date(order.created_at).toLocaleDateString('id-ID', {
                                                        year: 'numeric',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                                    <a 
                                                        href={route('admin.orders.pdf', order.id)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-emerald-500 text-white transition-colors rounded-lg text-xs font-bold"
                                                    >
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                        </svg>
                                                        Download PDF
                                                    </a>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-12 text-center text-sm text-slate-500 font-medium">
                                                Belum ada pesanan yang masuk.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {orders.links && orders.links.length > 3 && (
                            <div className="mt-6 flex justify-center">
                                <div className="flex flex-wrap gap-1">
                                    {orders.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                                                link.active ? 'bg-emerald-500 text-slate-900' : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                                            } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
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

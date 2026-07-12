import LexosLogo from '@/Components/LexosLogo';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    const stats = [
        { value: '5.000+', label: 'Bisnis Terdaftar' },
        { value: '99%', label: 'Tingkat Keberhasilan' },
        { value: '3 Hari', label: 'Rata-rata Selesai' },
    ];

    const testimonials = [
        {
            text: "HnH Consulting membantu PT kami berdiri dalam 3 hari kerja. Prosesnya transparan dan tim mereka sangat responsif!",
            author: "Budi Santoso",
            role: "Founder, PT Maju Kreatif",
            initials: "BS",
            color: "from-emerald-400 to-teal-500"
        },
        {
            text: "Merek dagang kami terdaftar resmi di DJKI berkat HnH Consulting. Prosesnya mudah dan harga sangat kompetitif.",
            author: "Sari Dewi",
            role: "CEO, CV Cahaya Nusantara",
            initials: "SD",
            color: "from-violet-400 to-purple-500"
        }
    ];

    return (
        <div className="min-h-screen flex bg-[#f8fafc]" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
            {/* ─── Left Panel – Branding ────────────────────────────── */}
            <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] bg-[#0a0f1e] flex-col justify-between relative overflow-hidden">
                {/* Geometric accent blobs */}
                <div className="absolute -top-32 -left-32 w-[480px] h-[480px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
                {/* Grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

                {/* Top: Logo */}
                <div className="relative z-10 px-10 pt-10">
                    <Link href="/">
                        <LexosLogo variant="light" size="md" />
                    </Link>
                </div>

                {/* Middle: Hero copy */}
                <div className="relative z-10 px-10 py-8 flex flex-col gap-10">
                    {/* Headline */}
                    <div className="flex flex-col gap-4">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-4 py-1.5 w-fit">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[11px] font-bold text-emerald-400 tracking-widest uppercase">Platform Legalitas Terpercaya</span>
                        </div>

                        <h1 className="text-4xl xl:text-5xl font-black text-white leading-[1.1] tracking-tight">
                            Dirikan Usaha<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                                Tanpa Ribet.
                            </span>
                        </h1>

                        <p className="text-slate-400 text-sm leading-relaxed font-medium max-w-sm">
                            Legalitas bisnis Anda beres dalam hitungan hari, bukan bulan.
                            Dari pendirian PT, Virtual Office, hingga perlindungan merek.
                        </p>
                    </div>

                    {/* Stats row */}
                    <div className="flex gap-8">
                        {stats.map((s, i) => (
                            <div key={i} className="flex flex-col gap-0.5">
                                <span className="text-2xl font-black text-white">{s.value}</span>
                                <span className="text-xs text-slate-500 font-medium">{s.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Testimonial cards */}
                    <div className="flex flex-col gap-3">
                        {testimonials.map((t, i) => (
                            <div key={i} className="bg-white/5 border border-white/8 rounded-2xl p-4 flex gap-3 backdrop-blur-sm">
                                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-black flex-shrink-0 mt-0.5`}>
                                    {t.initials}
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-[12px] text-slate-300 leading-relaxed font-medium">"{t.text}"</p>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[11px] font-bold text-white">{t.author}</span>
                                        <span className="text-slate-600">·</span>
                                        <span className="text-[11px] text-slate-500">{t.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom: Trust badges */}
                <div className="relative z-10 px-10 pb-10 flex items-center gap-6">
                    {/* Shield icon */}
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.957 11.957 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-[11px] text-slate-500 font-semibold">Terverifikasi Kemenkumham</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        <span className="text-[11px] text-slate-500 font-semibold">Data Terenkripsi & Aman</span>
                    </div>
                </div>
            </div>

            {/* ─── Right Panel – Form ────────────────────────────────── */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Mobile Logo */}
                <div className="lg:hidden flex items-center justify-between px-6 py-5 bg-white border-b border-slate-100">
                    <Link href="/">
                        <LexosLogo variant="dark" size="sm" />
                    </Link>
                    <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-black transition-colors">
                        ← Kembali ke Beranda
                    </Link>
                </div>

                {/* Form area */}
                <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 sm:px-10">
                    <div className="w-full max-w-[420px] flex flex-col gap-6">
                        {/* Back link - desktop */}
                        <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-700 transition-colors w-fit cursor-pointer">
                            <Link href="/" className="flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                                Kembali ke Beranda
                            </Link>
                        </div>

                        {/* Form card */}
                        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_4px_30px_rgba(0,0,0,0.06)] overflow-hidden">
                            {children}
                        </div>

                        {/* Footer note */}
                        <p className="text-center text-[11px] text-slate-400 font-medium leading-relaxed">
                            Dengan masuk, Anda menyetujui{' '}
                            <a href="#" className="text-slate-600 hover:text-black font-semibold transition-colors">Syarat Layanan</a>
                            {' '}dan{' '}
                            <a href="#" className="text-slate-600 hover:text-black font-semibold transition-colors">Kebijakan Privasi</a>
                            {' '}HnH Consulting.
                        </p>

                        <p className="text-center text-[10px] text-slate-300 font-medium">
                            © 2026 HnH Consulting Technology Pte. Ltd. — Semua hak dilindungi.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Head, Link } from '@inertiajs/react';
import React, { useState, useContext } from 'react';
import PublicLayout, { OrderContext } from '@/Layouts/PublicLayout';

export default function Welcome({ auth }) {
    // Interactive FAQ Accordion state
    const [expandedFaq, setExpandedFaq] = useState(null);

    const toggleFaq = (index) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const { openOrderModal } = useContext(OrderContext);

    const faqs = [
        {
            q: "Berapa lama proses pendirian PT di HnH Consulting?",
            a: "Proses pendirian PT Standar memakan waktu 3-5 hari kerja setelah dokumen lengkap ditandatangani. Untuk PT Perorangan bisa lebih cepat, sekitar 1-2 hari kerja karena proses verifikasi Kemenkumham yang lebih singkat."
        },
        {
            q: "Apakah alamat Virtual Office dari HnH Consulting bisa digunakan untuk PKP?",
            a: "Ya! Seluruh lokasi Virtual Office yang kami sediakan berada di zona komersial resmi dan memenuhi syarat untuk pengajuan Pengusaha Kena Pajak (PKP). Kami juga akan membantu memfasilitasi survei dari petugas pajak."
        },
        {
            q: "Apa perbedaan utama antara PT Biasa dan PT Perorangan?",
            a: "PT Biasa (Persekutuan Modal) memerlukan minimal 2 pemegang saham dan akta notaris. PT Perorangan hanya didirikan oleh 1 orang (yang bertindak sekaligus sebagai Direktur & Pemegang Saham) tanpa perlu akta notaris, cukup Surat Pernyataan Pendirian."
        },
        {
            q: "Bagaimana cara melakukan pembayaran dan apakah ada jaminan?",
            a: "Kami menyediakan opsi pembayaran bertahap (DP 50% di awal dan pelunasan setelah draf selesai) serta jaminan uang kembali 100% jika perizinan Anda ditolak oleh instansi pemerintah karena kesalahan dari pihak kami."
        }
    ];

    const featuredServices = [
        {
            name: "Pendirian PT Lengkap",
            desc: "Akta Notaris, SK Kemenkumham, NIB, NPWP, dan izin dasar operasional lengkap.",
            price: "Rp 3.900.000",
            badge: "Populer",
            icon: (
                <svg className="w-6 h-6 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            name: "PT Perorangan",
            desc: "Solusi legalitas untuk pendiri tunggal, cepat, tanpa akta notaris, modal ditentukan sendiri.",
            price: "Rp 1.490.000",
            badge: "Sangat Cepat",
            icon: (
                <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            )
        },
        {
            name: "Virtual Office Jakarta",
            desc: "Alamat bisnis prestisius di lokasi prime, penanganan surat, dan akses ruang meeting.",
            price: "Rp 2.700.000 / tahun",
            badge: "Hemat 40%",
            icon: (
                <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            )
        },
        {
            name: "Merek & HAKI",
            desc: "Perlindungan merek dagang, hak cipta, dan paten resmi terdaftar di DJKI.",
            price: "Rp 1.950.000",
            badge: "Proteksi Aman",
            icon: (
                <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.957 11.957 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )
        }
    ];

    return (
        <PublicLayout>
            <Head title="HnH Consulting - Legalitas & Perizinan Usaha Digital" />
            
            <div className="min-h-screen bg-[#FAFAFA] font-sans antialiased text-slate-800 pb-12">
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40"></div>

                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-20 relative">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 flex flex-col gap-6 md:gap-8">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full self-start">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                                Platform Legalitas #1 di Indonesia
                            </span>
                            
                            <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 leading-none">
                                Pendirian Usaha & <br className="hidden md:inline" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">Perizinan Hukum</span> <br />
                                Tanpa Batas.
                            </h1>

                            <p className="text-base md:text-lg text-slate-500 max-w-xl font-medium leading-relaxed">
                                HnH Consulting membantu ribuan pengusaha mendirikan PT, CV, mengurus perizinan OSS, hingga sewa Virtual Office dengan proses digital tercepat di Indonesia. Legal, aman, dan 100% transparan.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <button 
                                    onClick={() => openOrderModal('Konsultasi Gratis Pertama')}
                                    className="w-full sm:w-auto inline-flex items-center justify-center bg-black text-white hover:bg-emerald-400 hover:text-black font-bold text-base px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-black/10 hover:shadow-emerald-400/20"
                                >
                                    Mulai Konsultasi Gratis
                                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <a 
                                    href="#services-section" 
                                    className="w-full sm:w-auto inline-flex items-center justify-center bg-white border border-slate-200 hover:border-black text-slate-800 font-bold text-base px-8 py-4 rounded-full transition-all duration-300"
                                >
                                    Pelajari Layanan
                                </a>
                            </div>

                            {/* Trust Badges */}
                            <div className="pt-6 border-t border-slate-200/60 mt-4">
                                <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Telah dipercaya oleh</p>
                                <div className="flex flex-wrap items-center gap-6 md:gap-10 opacity-60">
                                    <span className="font-extrabold text-slate-800 tracking-wider">KOPERASI-ID</span>
                                    <span className="font-extrabold text-slate-800 tracking-wider">NUSA.TECH</span>
                                    <span className="font-extrabold text-slate-800 tracking-wider">VENTURA</span>
                                    <span className="font-extrabold text-slate-800 tracking-wider">STARTUPHub</span>
                                </div>
                            </div>
                        </div>

                        {/* Floating visual representation */}
                        <div className="lg:col-span-5 relative hidden lg:block">
                            <div className="absolute inset-0 bg-emerald-400 rounded-3xl blur-3xl opacity-15 -rotate-6 scale-95"></div>
                            
                            {/* Glassmorphism Mockup Card */}
                            <div className="relative bg-white/70 backdrop-blur-md border border-slate-200/80 p-8 rounded-[32px] shadow-[0_30px_70px_rgba(0,0,0,0.06)] flex flex-col gap-6">
                                <div className="flex items-center justify-between pb-4 border-b border-slate-200/50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                        <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                                    </div>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Digital Legal Dashboard</span>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <div className="bg-black text-white p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Pendirian Legalitas</span>
                                            <span className="text-sm font-bold text-emerald-400 mt-1">PT Lawmask Maju Bersama</span>
                                        </div>
                                        <span className="px-2.5 py-1 text-[10px] bg-emerald-950 text-emerald-400 rounded-full font-bold border border-emerald-900">AKTIF</span>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Alamat Kantor Bisnis</span>
                                            <span className="text-sm font-bold text-slate-800 mt-1">Virtual Office Jakarta Selatan</span>
                                        </div>
                                        <span className="px-2.5 py-1 text-[10px] bg-slate-200 text-slate-600 rounded-full font-bold">AKTIF</span>
                                    </div>

                                    <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Nomor Induk Berusaha</span>
                                            <span className="text-sm font-bold text-slate-800 mt-1">NIB #9120481204</span>
                                        </div>
                                        <span className="px-2.5 py-1 text-[10px] bg-amber-50 text-amber-700 border border-amber-200 rounded-full font-bold">PROSES</span>
                                    </div>
                                </div>

                                <div className="mt-2 text-center">
                                    <span className="text-xs text-slate-400 font-medium">Diupdate otomatis 1 menit yang lalu</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 2: Featured Services */}
                <section id="services-section" className="max-w-7xl mx-auto px-6 py-20 border-t border-slate-200/60 relative">
                    <div className="flex flex-col gap-4 mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Layanan Populer</span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Solusi Legalitas Bisnis Anda</h2>
                        <p className="text-slate-500 text-sm md:text-base max-w-xl font-medium">
                            Pilih layanan hukum yang sesuai dengan kebutuhan pendirian usaha atau operasional perusahaan Anda.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredServices.map((service, index) => (
                            <div 
                                key={index} 
                                className="bg-white border border-slate-200/70 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:border-black"
                            >
                                <div className="flex flex-col gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-emerald-400 transition-colors">
                                        {service.icon}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-slate-900 text-base">{service.name}</h3>
                                            {service.badge && (
                                                <span className="px-2 py-0.5 text-[9px] font-bold text-emerald-800 bg-emerald-50 rounded-full border border-emerald-100">
                                                    {service.badge}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed">
                                            {service.desc}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Mulai Dari</span>
                                        <span className="text-sm font-bold text-slate-900">{service.price}</span>
                                    </div>
                                    <button 
                                        onClick={() => openOrderModal(service.name)}
                                        className="p-2 rounded-full bg-slate-50 hover:bg-black hover:text-emerald-400 text-slate-800 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 3: Why Choose Us */}
                <section id="why-choose-section" className="bg-slate-900 text-white py-20 relative z-10">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center flex flex-col items-center gap-4 mb-16">
                            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">Keunggulan Kami</span>
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Mengapa Memilih HnH Consulting?</h2>
                            <p className="text-slate-400 text-sm md:text-base max-w-lg">
                                Kami merancang platform hukum digital terbaik untuk kenyamanan dan kepastian legalitas bisnis Anda.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* Card 1 */}
                            <div className="flex flex-col gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-950 transition-all duration-300">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-bold">Proses Digital & Tercepat</h3>
                                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                                    Tidak ada lagi tumpukan berkas fisik. Seluruh pengumpulan data dan dokumen hukum dilakukan 100% secara digital via dasbor interaktif kami.
                                </p>
                            </div>

                            {/* Card 2 */}
                            <div className="flex flex-col gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-950 transition-all duration-300">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.957 11.957 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-bold">Transparansi Harga 100%</h3>
                                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                                    Harga tertera adalah harga mutlak tanpa biaya siluman, agen tambahan, atau tagihan mendadak di akhir proses perizinan.
                                </p>
                            </div>

                            {/* Card 3 */}
                            <div className="flex flex-col gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-950 transition-all duration-300">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-bold">Garansi Uang Kembali</h3>
                                <p className="text-xs text-slate-400 leading-relaxed font-medium">
                                    Kami memberikan garansi pengembalian dana 100% jika permohonan legalitas perusahaan Anda gagal karena kendala kelalaian penanganan dari tim kami.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Steps Section */}
                <section className="max-w-7xl mx-auto px-6 py-20">
                    <div className="text-center flex flex-col items-center gap-4 mb-16">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Alur Kerja</span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">3 Langkah Mudah Berdiri Legal</h2>
                        <p className="text-slate-500 text-sm md:text-base max-w-md">
                            Proses pengurusan badan usaha Anda selesai dengan cepat melalui dasbor digital kami.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        {/* Horizontal connector line for desktop */}
                        <div className="absolute top-1/4 left-1/6 right-1/6 h-0.5 bg-slate-200/70 hidden md:block z-0"></div>

                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center gap-4 relative z-10 group">
                            <div className="w-16 h-16 rounded-full bg-white border border-slate-200 text-slate-800 font-extrabold text-xl flex items-center justify-center shadow-sm group-hover:bg-black group-hover:text-emerald-400 transition-all duration-300">
                                01
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg">Pilih Layanan & Paket</h3>
                            <p className="text-xs text-slate-500 max-w-xs font-medium leading-relaxed">
                                Pilih paket pendirian badan usaha atau sewa Virtual Office secara transparan sesuai budget Anda.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center gap-4 relative z-10 group">
                            <div className="w-16 h-16 rounded-full bg-white border border-slate-200 text-slate-800 font-extrabold text-xl flex items-center justify-center shadow-sm group-hover:bg-black group-hover:text-emerald-400 transition-all duration-300">
                                02
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg">Isi Formulir Online</h3>
                            <p className="text-xs text-slate-500 max-w-xs font-medium leading-relaxed">
                                Unggah dokumen persyaratan (KTP, NPWP) dan isikan nama usulan perusahaan Anda secara langsung di portal kami.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center gap-4 relative z-10 group">
                            <div className="w-16 h-16 rounded-full bg-white border border-slate-200 text-slate-800 font-extrabold text-xl flex items-center justify-center shadow-sm group-hover:bg-black group-hover:text-emerald-400 transition-all duration-300">
                                03
                            </div>
                            <h3 className="font-bold text-slate-900 text-lg">Legalitas Selesai & Aktif</h3>
                            <p className="text-xs text-slate-500 max-w-xs font-medium leading-relaxed">
                                Kami memproses semuanya ke Kemenkumham & BKPM. SK, Akta, dan NIB diterbitkan serta dokumen legalitas siap digunakan.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Section 5: FAQs Section */}
                <section id="faq-section" className="max-w-4xl mx-auto px-6 py-20 border-t border-slate-200/60">
                    <div className="text-center flex flex-col items-center gap-4 mb-12">
                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Tanya Jawab</span>
                        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Pertanyaan yang Sering Diajukan</h2>
                    </div>

                    <div className="flex flex-col gap-4">
                        {faqs.map((faq, index) => (
                            <div 
                                key={index} 
                                className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden shadow-sm"
                            >
                                <button 
                                    onClick={() => toggleFaq(index)}
                                    className="w-full flex items-center justify-between p-6 text-left font-bold text-slate-900 hover:bg-slate-50 transition-colors focus:outline-none"
                                >
                                    <span className="text-sm md:text-base">{faq.q}</span>
                                    <svg 
                                        className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${expandedFaq === index ? 'rotate-180 text-black' : ''}`} 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor" 
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                
                                <div 
                                    className={`transition-all duration-300 overflow-hidden ${
                                        expandedFaq === index ? 'max-h-[300px] border-t border-slate-100' : 'max-h-0'
                                    }`}
                                >
                                    <p className="p-6 text-xs md:text-sm text-slate-500 leading-relaxed font-medium">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Call to Action Section */}
                <section className="max-w-7xl mx-auto px-6 mb-12">
                    <div className="bg-gradient-to-br from-slate-900 to-black text-white p-12 md:p-20 rounded-[32px] text-center relative overflow-hidden flex flex-col items-center gap-6">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#10b981_20%,transparent_100%)] pointer-events-none opacity-20"></div>
                        <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-none relative z-10">Siap Mendirikan Bisnis Anda Hari Ini?</h2>
                        <p className="text-sm md:text-base text-slate-400 max-w-md relative z-10 font-medium">
                            Konsultasikan gratis rencana legalitas perusahaan Anda dengan konsultan hukum berpengalaman kami.
                        </p>
                        <button 
                            onClick={() => openOrderModal('Paket Lengkap Pendirian Usaha')}
                            className="bg-emerald-400 hover:bg-white text-black font-bold text-base px-8 py-4 rounded-full transition-all duration-300 relative z-10 shadow-lg shadow-emerald-400/20"
                        >
                            Hubungi Konsultan Sekarang
                        </button>
                    </div>
                </section>
            </div>
        </PublicLayout>
    );
}
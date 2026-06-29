import { Head, Link } from '@inertiajs/react';
import React, { useState } from 'react';
import MegaMenu from '@/Components/MegaMenu';
import LexosLogo from '@/Components/LexosLogo';

export default function Welcome({ auth }) {
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

    // Interactive FAQ Accordion state
    const [expandedFaq, setExpandedFaq] = useState(null);

    // Interactive Order/Consultation Modal states
    const [selectedService, setSelectedService] = useState(null);
    const [orderStep, setOrderStep] = useState(1);
    const [businessName, setBusinessName] = useState('');
    const [businessDesc, setBusinessDesc] = useState('');
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientPhone, setClientPhone] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [generatedOrderId, setGeneratedOrderId] = useState('');

    const toggleFaq = (index) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    const handleSelectService = (serviceName) => {
        setSelectedService(serviceName);
        setOrderStep(1);
        setOrderSuccess(false);
    };

    const handleSubmitOrder = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setOrderSuccess(true);
            setGeneratedOrderId('LX-' + Math.floor(100000 + Math.random() * 900000));
        }, 1500);
    };

    const handleCloseModal = () => {
        setSelectedService(null);
        setOrderStep(1);
        setBusinessName('');
        setBusinessDesc('');
        setClientName('');
        setClientEmail('');
        setClientPhone('');
        setOrderSuccess(false);
    };

    const faqs = [
        {
            q: "Berapa lama proses pendirian PT di LEXOS?",
            a: "Proses pendirian PT Standar memakan waktu 3-5 hari kerja setelah dokumen lengkap ditandatangani. Untuk PT Perorangan bisa lebih cepat, sekitar 1-2 hari kerja karena proses verifikasi Kemenkumham yang lebih singkat."
        },
        {
            q: "Apakah alamat Virtual Office dari LEXOS bisa digunakan untuk PKP?",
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
        <>
            <Head title="LEXOS - Legalitas & Perizinan Usaha Digital" />
            
            <div className="min-h-screen bg-[#FAFAFA] font-sans antialiased text-slate-800 pb-12">
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40"></div>

                {/* Header */}
                <header className="sticky top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-50">
                    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-center gap-10">
                            <a href="#">
                                <LexosLogo variant="dark" size="sm" />
                            </a>

                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex items-center gap-8">
                                {/* Services Nav - remove relative to position dropdown to header */}
                                <div
                                    className="py-6 group"
                                    onMouseEnter={() => setIsMegaMenuOpen(true)}
                                    onMouseLeave={() => setIsMegaMenuOpen(false)}
                                >
                                    <button className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-black transition-colors focus:outline-none">
                                        Services
                                        <svg 
                                            className={`w-3.5 h-3.5 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180 text-black' : 'text-slate-400'}`} 
                                            fill="none" 
                                            viewBox="0 0 24 24" 
                                            stroke="currentColor"
                                            strokeWidth={2.5}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </div>

                                <Link href="/services" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors">
                                    All Services
                                </Link>
                                <Link href="/articles" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors">
                                    Articles & Blog
                                </Link>
                                <a href="#services-section" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors">
                                    Featured Services
                                </a>
                                <a href="#why-choose-section" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors">
                                    Why Choose Us
                                </a>
                                <a href="#faq-section" className="text-sm font-semibold text-slate-600 hover:text-black transition-colors">
                                    FAQ
                                </a>
                            </nav>
                        </div>

                        {/* Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="text-sm font-bold text-slate-700 hover:text-black transition-colors"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="text-sm font-bold text-slate-600 hover:text-black transition-colors px-3 py-2"
                                    >
                                        Log in
                                    </Link>
                                    <button
                                        onClick={() => handleSelectService('Konsultasi Umum Legalitas')}
                                        className="inline-flex items-center justify-center bg-black text-white hover:bg-emerald-400 hover:text-black font-bold text-sm px-6 py-2.5 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_20px_rgba(52,211,153,0.3)] border border-transparent hover:border-emerald-400"
                                    >
                                        Get Started
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button 
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-slate-700 hover:text-black focus:outline-none"
                        >
                            {isMobileMenuOpen ? (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Mega Menu Dropdown placed directly inside header to align relative to it */}
                    <div 
                        onMouseEnter={() => setIsMegaMenuOpen(true)}
                        onMouseLeave={() => setIsMegaMenuOpen(false)}
                    >
                        <MegaMenu isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />
                    </div>
                </header>

                {/* Mobile Menu Drawer */}
                <div className={`fixed inset-0 bg-white z-40 md:hidden pt-24 px-6 flex flex-col justify-between transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col gap-6 overflow-y-auto max-h-[70vh]">
                        {/* Services Nested Drawer */}
                        <div>
                            <button 
                                onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                                className="w-full flex items-center justify-between text-lg font-bold text-slate-800 py-2 border-b border-slate-100"
                            >
                                Services
                                <svg className={`w-5 h-5 transition-transform duration-300 ${isMobileServicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            
                            <div className={`mt-3 pl-4 flex flex-col gap-4 overflow-hidden transition-all duration-300 ${isMobileServicesOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div>
                                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Badan Usaha</h5>
                                    <div className="flex flex-col gap-2">
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('Pendirian PT'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">Pendirian PT</a>
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('Pendirian CV'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">Pendirian CV</a>
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('PT Perorangan'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600 flex items-center">
                                            PT Perorangan
                                            <span className="ml-2 px-1.5 py-0.2 text-[8px] font-bold text-purple-600 bg-purple-100 rounded-full">New</span>
                                        </a>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Perizinan</h5>
                                    <div className="flex flex-col gap-2">
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('NIB & OSS'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">NIB & OSS</a>
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('Izin PKP'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">Izin PKP</a>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Lainnya</h5>
                                    <div className="flex flex-col gap-2">
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('Sewa Virtual Office'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">Virtual Office</a>
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSelectService('Pendaftaran Merek'); setIsMobileMenuOpen(false); }} className="text-sm font-semibold text-slate-600">Merek & HAKI</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <a href="#services-section" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">Featured Services</a>
                        <a href="#why-choose-section" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">Why Choose Us</a>
                        <a href="#faq-section" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">FAQ</a>
                    </div>

                    <div className="pb-10 flex flex-col gap-4">
                        {auth.user ? (
                            <Link href={route('dashboard')} className="w-full text-center py-3 bg-black text-white rounded-full font-bold">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link href={route('login')} className="w-full text-center py-3 border border-slate-200 text-slate-800 rounded-full font-semibold">
                                    Log in
                                </Link>
                                <button onClick={() => { handleSelectService('Konsultasi Umum'); setIsMobileMenuOpen(false); }} className="w-full text-center py-3 bg-black text-white hover:bg-emerald-400 hover:text-black rounded-full font-bold transition-all">
                                    Get Started
                                </button>
                            </>
                        )}
                    </div>
                </div>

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
                                LEXOS membantu ribuan pengusaha mendirikan PT, CV, mengurus perizinan OSS, hingga sewa Virtual Office dengan proses digital tercepat di Indonesia. Legal, aman, dan 100% transparan.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <button 
                                    onClick={() => handleSelectService('Konsultasi Gratis Pertama')}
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
                                        onClick={() => handleSelectService(service.name)}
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
                            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Mengapa Memilih LEXOS?</h2>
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
                            onClick={() => handleSelectService('Paket Lengkap Pendirian Usaha')}
                            className="bg-emerald-400 hover:bg-white text-black font-bold text-base px-8 py-4 rounded-full transition-all duration-300 relative z-10 shadow-lg shadow-emerald-400/20"
                        >
                            Hubungi Konsultan Sekarang
                        </button>
                    </div>
                </section>

                {/* ═══════════════════════════════════════ FOOTER ══════════════════════════════════════ */}
                <footer className="bg-[#0a0f1e] text-white relative overflow-hidden">
                    {/* Decorative blobs */}
                    <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
                    {/* Grid pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

                    {/* ── Top CTA Banner ── */}
                    <div className="relative z-10 border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Konsultasi Gratis</span>
                                <p className="text-lg font-black text-white tracking-tight">Ada pertanyaan? Tim hukum kami siap membantu.</p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                                <a
                                    href="https://wa.me/628123456789"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-emerald-500/20"
                                >
                                    {/* WhatsApp icon */}
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                    </svg>
                                    Chat via WhatsApp
                                </a>
                                <a
                                    href="tel:+628123456789"
                                    className="flex items-center gap-2.5 border border-white/10 hover:border-white/30 text-white/80 hover:text-white font-semibold text-sm px-5 py-3 rounded-full transition-all duration-300"
                                >
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    Hubungi Kami
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* ── Main Footer Grid ── */}
                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

                        {/* Column 1 – Brand */}
                        <div className="flex flex-col gap-5 lg:col-span-1">
                            <LexosLogo variant="light" size="sm" />
                            <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-xs">
                                Platform legalitas dan perizinan usaha digital terpercaya di Indonesia. Kami hadir untuk mempercepat pertumbuhan bisnis Anda.
                            </p>
                            {/* Social icons */}
                            <div className="flex items-center gap-3">
                                {/* Instagram */}
                                <a href="#" aria-label="Instagram LEXOS" className="w-9 h-9 rounded-full border border-white/10 hover:border-emerald-400 hover:bg-emerald-400/10 flex items-center justify-center text-slate-400 hover:text-emerald-400 transition-all duration-200">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                    </svg>
                                </a>
                                {/* LinkedIn */}
                                <a href="#" aria-label="LinkedIn LEXOS" className="w-9 h-9 rounded-full border border-white/10 hover:border-blue-400 hover:bg-blue-400/10 flex items-center justify-center text-slate-400 hover:text-blue-400 transition-all duration-200">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                    </svg>
                                </a>
                                {/* Twitter/X */}
                                <a href="#" aria-label="Twitter LEXOS" className="w-9 h-9 rounded-full border border-white/10 hover:border-white/40 hover:bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-200">
                                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                                    </svg>
                                </a>
                                {/* YouTube */}
                                <a href="#" aria-label="YouTube LEXOS" className="w-9 h-9 rounded-full border border-white/10 hover:border-red-400 hover:bg-red-400/10 flex items-center justify-center text-slate-400 hover:text-red-400 transition-all duration-200">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* Column 2 – Layanan */}
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h4 className="text-sm font-black text-white">Layanan Kami</h4>
                                <div className="w-8 h-0.5 bg-emerald-400 rounded-full" />
                            </div>
                            <ul className="flex flex-col gap-3">
                                {[
                                    { label: 'Pendirian PT Lengkap', icon: '🏢' },
                                    { label: 'PT Perorangan', icon: '👤' },
                                    { label: 'Pendirian CV', icon: '📋' },
                                    { label: 'Virtual Office Jakarta', icon: '🏙️' },
                                    { label: 'Merek & HAKI', icon: '™️' },
                                    { label: 'NPWP & Pajak', icon: '📊' },
                                    { label: 'NIB & OSS', icon: '📑' },
                                ].map((item, i) => (
                                    <li key={i}>
                                        <a href="#" className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-emerald-400 font-medium transition-colors group">
                                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 3 – Perusahaan */}
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h4 className="text-sm font-black text-white">Perusahaan</h4>
                                <div className="w-8 h-0.5 bg-emerald-400 rounded-full" />
                            </div>
                            <ul className="flex flex-col gap-3">
                                {[
                                    'Tentang LEXOS',
                                    'Karir di LEXOS',
                                    'Blog & Artikel Hukum',
                                    'Mitra & Afiliasi',
                                    'Testimoni Klien',
                                    'Pusat Bantuan',
                                ].map((item, i) => (
                                    <li key={i}>
                                        <a href="#" className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-emerald-400 font-medium transition-colors group">
                                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Column 4 – Kontak & Trust */}
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h4 className="text-sm font-black text-white">Hubungi Kami</h4>
                                <div className="w-8 h-0.5 bg-emerald-400 rounded-full" />
                            </div>
                            <ul className="flex flex-col gap-3.5">
                                <li className="flex items-start gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <span className="text-xs text-slate-400 font-medium leading-relaxed">
                                        Gedung Mayapada Tower Lt. 7<br />Jl. Jend. Sudirman Kav. 28, Jakarta Selatan 12920
                                    </span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <a href="tel:+62211234567" className="text-xs text-slate-400 hover:text-emerald-400 font-medium transition-colors">(021) 123-4567</a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <a href="mailto:halo@lexos.id" className="text-xs text-slate-400 hover:text-emerald-400 font-medium transition-colors">halo@lexos.id</a>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-3.5 h-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                        </svg>
                                    </div>
                                    <a href="https://wa.me/628123456789" target="_blank" rel="noopener noreferrer" className="text-xs text-slate-400 hover:text-emerald-400 font-medium transition-colors">+62 812-3456-789 (WA)</a>
                                </li>
                            </ul>

                            {/* Jam operasional */}
                            <div className="bg-white/4 border border-white/8 rounded-xl p-4 flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-[11px] font-bold text-white uppercase tracking-wide">Jam Operasional</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <div className="flex justify-between">
                                        <span className="text-[11px] text-slate-400">Senin – Jumat</span>
                                        <span className="text-[11px] text-white font-semibold">08.00 – 17.00 WIB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[11px] text-slate-400">Sabtu</span>
                                        <span className="text-[11px] text-white font-semibold">09.00 – 14.00 WIB</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[11px] text-slate-500">Minggu & Hari Libur</span>
                                        <span className="text-[11px] text-slate-500">Tutup</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Trust Badges ── */}
                    <div className="relative z-10 border-t border-white/5">
                        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-center gap-6">
                            {[
                                { icon: '🏛️', label: 'Kemenkumham RI', sub: 'Terdaftar Resmi' },
                                { icon: '⚖️', label: 'Asosiasi Konsultan Hukum', sub: 'Anggota Aktif' },
                                { icon: '🔐', label: 'SSL 256-bit Encrypted', sub: 'Data Aman' },
                                { icon: '✅', label: 'ISO 27001 Certified', sub: 'Keamanan Informasi' },
                                { icon: '💳', label: 'Garansi Uang Kembali', sub: '100% Jika Gagal' },
                            ].map((badge, i) => (
                                <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/6 bg-white/3">
                                    <span className="text-base">{badge.icon}</span>
                                    <div className="flex flex-col gap-0">
                                        <span className="text-[11px] font-bold text-white/80">{badge.label}</span>
                                        <span className="text-[10px] text-slate-500">{badge.sub}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── Bottom Bar ── */}
                    <div className="relative z-10 border-t border-white/5">
                        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <p className="text-[11px] text-slate-500 font-medium text-center sm:text-left">
                                © 2026 PT LEXOS Teknologi Hukum. Semua hak dilindungi undang-undang.
                            </p>
                            <div className="flex items-center gap-4">
                                <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 font-semibold transition-colors">Kebijakan Privasi</a>
                                <span className="text-slate-700">·</span>
                                <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 font-semibold transition-colors">Syarat & Ketentuan</a>
                                <span className="text-slate-700">·</span>
                                <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 font-semibold transition-colors">Sitemap</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>

            {/* Interactive Order Modal */}
            {selectedService && (
                <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200/60 animate-in fade-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Formulir Layanan</span>
                                <h3 className="text-base font-bold text-slate-950 mt-0.5">{selectedService}</h3>
                            </div>
                            <button 
                                onClick={handleCloseModal}
                                className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-black hover:border-black transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        {!orderSuccess ? (
                            <form onSubmit={handleSubmitOrder}>
                                {/* Progress Indicator */}
                                <div className="px-6 pt-4 flex items-center justify-between text-xs font-bold text-slate-400">
                                    <span className={orderStep >= 1 ? "text-slate-900" : ""}>1. Deskripsi</span>
                                    <span className="w-8 h-px bg-slate-200"></span>
                                    <span className={orderStep >= 2 ? "text-slate-900" : ""}>2. Kontak Kami</span>
                                </div>

                                {/* Form Body */}
                                <div className="p-6 flex flex-col gap-4">
                                    {orderStep === 1 ? (
                                        <div className="flex flex-col gap-4 animate-in slide-in-from-right-4 duration-200">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-slate-700">Nama Calon Perusahaan / Merek</label>
                                                <input 
                                                    type="text" 
                                                    required 
                                                    value={businessName}
                                                    onChange={(e) => setBusinessName(e.target.value)}
                                                    placeholder="Contoh: PT Maju Sukses Kreatif"
                                                    className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-slate-700">Keterangan Tambahan / Deskripsi Bisnis</label>
                                                <textarea 
                                                    rows={3} 
                                                    value={businessDesc}
                                                    onChange={(e) => setBusinessDesc(e.target.value)}
                                                    placeholder="Deskripsikan secara singkat bidang usaha Anda atau detail khusus."
                                                    className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm resize-none"
                                                />
                                            </div>
                                            
                                            <button 
                                                type="button" 
                                                onClick={() => {
                                                    if (businessName.trim() === '') {
                                                        alert('Harap isi Nama Calon Perusahaan.');
                                                    } else {
                                                        setOrderStep(2);
                                                    }
                                                }}
                                                className="w-full bg-black text-white py-3 rounded-full text-sm font-bold mt-2 hover:bg-emerald-400 hover:text-black transition-colors"
                                            >
                                                Lanjutkan
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-4 animate-in slide-in-from-right-4 duration-200">
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-slate-700">Nama Lengkap Pemohon</label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={clientName}
                                                    onChange={(e) => setClientName(e.target.value)}
                                                    placeholder="Contoh: Budi Pratama"
                                                    className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-slate-700">Alamat Email</label>
                                                <input 
                                                    type="email" 
                                                    required
                                                    value={clientEmail}
                                                    onChange={(e) => setClientEmail(e.target.value)}
                                                    placeholder="Contoh: budi@gmail.com"
                                                    className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm"
                                                />
                                            </div>
                                            <div className="flex flex-col gap-1.5">
                                                <label className="text-xs font-bold text-slate-700">Nomor WhatsApp Aktif</label>
                                                <input 
                                                    type="tel" 
                                                    required
                                                    value={clientPhone}
                                                    onChange={(e) => setClientPhone(e.target.value)}
                                                    placeholder="Contoh: 08123456789"
                                                    className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm"
                                                />
                                            </div>

                                            <div className="flex items-center gap-3 mt-2">
                                                <button 
                                                    type="button" 
                                                    onClick={() => setOrderStep(1)}
                                                    className="w-1/3 border border-slate-200 text-slate-800 py-3 rounded-full text-sm font-bold hover:bg-slate-50 transition-colors"
                                                >
                                                    Kembali
                                                </button>
                                                <button 
                                                    type="submit" 
                                                    disabled={isSubmitting}
                                                    className="w-2/3 bg-black text-white hover:bg-emerald-400 hover:text-black py-3 rounded-full text-sm font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                            </svg>
                                                            Memproses...
                                                        </>
                                                    ) : (
                                                        'Kirim Pengajuan'
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </form>
                        ) : (
                            <div className="p-6 flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-200">
                                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-inner border border-emerald-100">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <h4 className="text-lg font-black text-slate-900">Pengajuan Terkirim!</h4>
                                    <p className="text-xs text-slate-500 max-w-sm leading-relaxed font-medium">
                                        Terima kasih. Pengajuan layanan legalitas Anda telah berhasil kami terima. Nomor order Anda adalah:
                                    </p>
                                    <span className="font-extrabold text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded-lg self-center mt-2 tracking-widest">{generatedOrderId}</span>
                                </div>

                                <div className="w-full bg-slate-50 rounded-2xl border border-slate-100 p-4 text-left flex flex-col gap-2">
                                    <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                                        <span>Layanan:</span>
                                        <span className="font-bold text-slate-800">{selectedService}</span>
                                    </div>
                                    <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                                        <span>Perusahaan:</span>
                                        <span className="font-bold text-slate-800">{businessName}</span>
                                    </div>
                                    <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                                        <span>Kontak:</span>
                                        <span className="font-bold text-slate-800">{clientName} ({clientPhone})</span>
                                    </div>
                                </div>

                                <p className="text-[10px] text-slate-400 font-medium leading-relaxed max-w-xs">
                                    Konsultan kami akan menghubungi Anda via WhatsApp dalam waktu maksimal 15 menit untuk memverifikasi dokumen persyaratan Anda.
                                </p>

                                <div className="w-full flex flex-col gap-2">
                                    <a 
                                        href={`https://wa.me/628123456789?text=Halo%20LEXOS%2C%20saya%20ingin%20memproses%20order%20${generatedOrderId}%20layanan%20${selectedService}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-emerald-500 text-white font-bold py-3 rounded-full text-sm hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        Hubungi Konsultan via WA
                                    </a>
                                    <button 
                                        onClick={handleCloseModal}
                                        className="w-full border border-slate-200 text-slate-700 font-bold py-3 rounded-full text-sm hover:bg-slate-50 transition-colors"
                                    >
                                        Tutup
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

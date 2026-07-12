import React, { useState } from 'react';
import { Head, Link, usePage } from '@inertiajs/react';
import LexosLogo from '@/Components/LexosLogo';
import MegaMenu from '@/Components/MegaMenu';

export const OrderContext = React.createContext({
    openOrderModal: (serviceName) => {
        if (typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('triggerOrderModal', { detail: serviceName }));
        }
    }
});

export default function PublicLayout({ children }) {
    const { auth, services = [] } = usePage().props;
    const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

    // Interactive Order/Consultation Modal states
    const [selectedService, setSelectedService] = useState(null);
    React.useEffect(() => {
        const handleTrigger = (e) => openOrderModal(e.detail);
        window.addEventListener('triggerOrderModal', handleTrigger);
        return () => window.removeEventListener('triggerOrderModal', handleTrigger);
    }, []);
    const [orderStep, setOrderStep] = useState(1);
    const [businessName, setBusinessName] = useState('');
    const [businessDesc, setBusinessDesc] = useState('');
    const [clientName, setClientName] = useState('');
    const [clientEmail, setClientEmail] = useState('');
    const [clientPhone, setClientPhone] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [generatedOrderId, setGeneratedOrderId] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const openOrderModal = (serviceName) => {
        setSelectedService(serviceName || (services.length > 0 ? services[0].name : ''));
        setOrderStep(1);
        setOrderSuccess(false);
        setValidationErrors({});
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

    const handleSubmitOrder = async (e) => {
        e.preventDefault();

        if (!selectedService) {
            alert('Harap pilih layanan terlebih dahulu.');
            return;
        }

        setValidationErrors({});
        setIsSubmitting(true);
        try {
            const response = await window.axios.post('/orders', {
                businessName,
                businessDesc,
                clientName,
                clientEmail,
                clientPhone,
                selectedService,
            });

            if (response.data && response.data.orderId) {
                setGeneratedOrderId(response.data.orderId);
                setOrderSuccess(true);
            } else {
                throw new Error('No orderId returned from server');
            }
        } catch (error) {
            console.error('Order submission error:', error);
            if (error.response && error.response.status === 422) {
                setValidationErrors(error.response.data.errors || {});
                // Jika error ada di step 1, kembali ke step 1
                if (error.response.data.errors.businessName || error.response.data.errors.selectedService) {
                    setOrderStep(1);
                }
            } else {
                alert('Terjadi kesalahan saat memproses order. Silakan coba lagi.');
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <OrderContext.Provider value={{ openOrderModal }}>
            <div className="min-h-screen bg-[#FAFAFA] font-sans antialiased text-slate-800 flex flex-col justify-between" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
                {/* Decorative background grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40"></div>

                {/* Header */}
                <header className="sticky top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200/50 z-50">
                    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex items-center gap-10">
                            <Link href="/">
                                <LexosLogo variant="dark" size="sm" />
                            </Link>

                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex items-center gap-8">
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
                            </nav>
                        </div>

                        {/* Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {auth?.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="text-sm font-bold text-slate-700 hover:text-black transition-colors"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <button
                                    onClick={() => openOrderModal('Konsultasi Umum Legalitas')}
                                    className="inline-flex items-center justify-center bg-black text-white hover:bg-emerald-400 hover:text-black font-bold text-sm px-6 py-2.5 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_20px_rgba(52,211,153,0.3)] border border-transparent hover:border-emerald-400"
                                >
                                    Get Started
                                </button>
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

                    {/* Mega Menu Dropdown */}
                    <div
                        onMouseEnter={() => setIsMegaMenuOpen(true)}
                        onMouseLeave={() => setIsMegaMenuOpen(false)}
                    >
                        <MegaMenu isOpen={isMegaMenuOpen} onSelectService={openOrderModal} />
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
                                        <Link href="/services/badan-usaha" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">Pendirian PT</Link>
                                        <Link href="/services/badan-usaha" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">Pendirian CV</Link>
                                        <Link href="/services/badan-usaha" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600 flex items-center">
                                            PT Perorangan
                                            <span className="ml-2 px-1.5 py-0.2 text-[8px] font-bold text-purple-600 bg-purple-100 rounded-full">New</span>
                                        </Link>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Perizinan</h5>
                                    <div className="flex flex-col gap-2">
                                        <Link href="/services/perizinan" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">NIB & OSS</Link>
                                        <Link href="/services/perizinan" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">Izin PKP</Link>
                                    </div>
                                </div>

                                <div>
                                    <h5 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Lainnya</h5>
                                    <div className="flex flex-col gap-2">
                                        <Link href="/services/lainnya" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">Virtual Office</Link>
                                        <Link href="/services/lainnya" onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-semibold text-slate-600">Merek & HAKI</Link>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link href="/services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">All Services</Link>
                        <Link href="/articles" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-slate-800 py-2 border-b border-slate-100">Articles & Blog</Link>
                    </div>

                    <div className="pb-10 flex flex-col gap-4">
                        {auth?.user ? (
                            <Link href={route('dashboard')} className="w-full text-center py-3 bg-black text-white rounded-full font-bold">
                                Go to Dashboard
                            </Link>
                        ) : (
                            <button onClick={() => { openOrderModal('Konsultasi Umum'); setIsMobileMenuOpen(false); }} className="w-full text-center py-3 bg-black text-white hover:bg-emerald-400 hover:text-black rounded-full font-bold transition-all">
                                Get Started
                            </button>
                        )}
                    </div>
                </div>

                {/* Content area */}
                <main className="flex-grow z-10">
                    {children}
                </main>

                {/* Footer */}
                <footer className="bg-[#0a0f1e] text-white relative overflow-hidden mt-20">
                    {/* Decorative blobs */}
                    <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />
                    {/* Grid pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

                    {/* Top CTA Banner */}
                    <div className="relative z-10 border-b border-white/5">
                        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase">Konsultasi Gratis</span>
                                <p className="text-lg font-black text-white tracking-tight">Ada pertanyaan? Tim hukum kami siap membantu.</p>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                                <a
                                    href="https://wa.me/6281286056398"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-emerald-500/20"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Chat via WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Main Footer Grid */}
                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                        {/* Brand Column */}
                        <div className="flex flex-col gap-5 lg:col-span-1">
                            <LexosLogo variant="light" size="sm" />
                            <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-xs">
                                Platform legalitas dan perizinan usaha digital terpercaya di Indonesia. Kami hadir untuk mempercepat pertumbuhan bisnis Anda.
                            </p>
                        </div>

                        {/* Services Link Column */}
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h4 className="text-sm font-black text-white">Layanan Kami</h4>
                                <div className="w-8 h-0.5 bg-emerald-400 rounded-full" />
                            </div>
                            <ul className="flex flex-col gap-3">
                                {[
                                    { label: 'Pendirian PT Lengkap', path: '/services/badan-usaha' },
                                    { label: 'PT Perorangan', path: '/services/badan-usaha' },
                                    { label: 'Pendirian CV', path: '/services/badan-usaha' },
                                    { label: 'Virtual Office Jakarta', path: '/services/lainnya' },
                                    { label: 'Merek & HAKI', path: '/services/lainnya' },
                                    { label: 'NIB & OSS', path: '/services/perizinan' },
                                ].map((item, i) => (
                                    <li key={i}>
                                        <Link href={item.path} className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-emerald-400 font-medium transition-colors group">
                                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company Link Column */}
                        <div className="flex flex-col gap-5">
                            <div className="flex flex-col gap-1.5">
                                <h4 className="text-sm font-black text-white">Perusahaan</h4>
                                <div className="w-8 h-0.5 bg-emerald-400 rounded-full" />
                            </div>
                            <ul className="flex flex-col gap-3">
                                {[
                                    { label: 'Tentang HnH Consulting', path: '/' },
                                    { label: 'Blog & Artikel Hukum', path: '/articles' },
                                    { label: 'All Services', path: '/services' },
                                ].map((item, i) => (
                                    <li key={i}>
                                        <Link href={item.path} className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-emerald-400 font-medium transition-colors group">
                                            <svg className="w-3.5 h-3.5 text-slate-600 group-hover:text-emerald-400 transition-colors flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact Info Column */}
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
                                    <a href="mailto:halo@hnhconsulting.com" className="text-xs text-slate-400 hover:text-emerald-400 font-medium transition-colors">halo@hnhconsulting.com</a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="relative z-10 border-t border-white/5">
                        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
                            <p className="text-[11px] text-slate-500 font-medium text-center sm:text-left">
                                © 2026 PT HnH Consulting Teknologi Hukum. Semua hak dilindungi undang-undang.
                            </p>
                            <div className="flex items-center gap-4">
                                <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 font-semibold transition-colors">Kebijakan Privasi</a>
                                <span className="text-slate-700">·</span>
                                <a href="#" className="text-[11px] text-slate-500 hover:text-slate-300 font-semibold transition-colors">Syarat & Ketentuan</a>
                            </div>
                        </div>
                    </div>
                </footer>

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
                                                    <label className="text-xs font-bold text-slate-700">Pilih Layanan</label>
                                                    <select
                                                        value={selectedService || ''}
                                                        onChange={(e) => setSelectedService(e.target.value)}
                                                        required
                                                        className="px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-black text-sm bg-white"
                                                    >
                                                        <option value="" disabled>-- Pilih Layanan --</option>
                                                        {services.map((svc) => (
                                                            <option key={svc.id} value={svc.name}>
                                                                {svc.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    {validationErrors.selectedService && <span className="text-[10px] text-rose-500 font-bold">{validationErrors.selectedService[0]}</span>}
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-slate-700">Nama Calon Perusahaan / Merek</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={businessName}
                                                        onChange={(e) => setBusinessName(e.target.value)}
                                                        placeholder="Contoh: PT Maju Sukses Kreatif"
                                                        className={`px-4 py-2.5 rounded-xl border ${validationErrors.businessName ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-black'} focus:outline-none text-sm`}
                                                    />
                                                    {validationErrors.businessName && <span className="text-[10px] text-rose-500 font-bold">{validationErrors.businessName[0]}</span>}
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
                                                        className={`px-4 py-2.5 rounded-xl border ${validationErrors.clientName ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-black'} focus:outline-none text-sm`}
                                                    />
                                                    {validationErrors.clientName && <span className="text-[10px] text-rose-500 font-bold">{validationErrors.clientName[0]}</span>}
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-slate-700">Alamat Email</label>
                                                    <input
                                                        type="email"
                                                        required
                                                        value={clientEmail}
                                                        onChange={(e) => setClientEmail(e.target.value)}
                                                        placeholder="Contoh: budi@gmail.com"
                                                        className={`px-4 py-2.5 rounded-xl border ${validationErrors.clientEmail ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-black'} focus:outline-none text-sm`}
                                                    />
                                                    {validationErrors.clientEmail && <span className="text-[10px] text-rose-500 font-bold">{validationErrors.clientEmail[0]}</span>}
                                                </div>
                                                <div className="flex flex-col gap-1.5">
                                                    <label className="text-xs font-bold text-slate-700">Nomor WhatsApp Aktif</label>
                                                    <input
                                                        type="tel"
                                                        required
                                                        value={clientPhone}
                                                        onChange={(e) => setClientPhone(e.target.value)}
                                                        placeholder="Contoh: 08123456789"
                                                        className={`px-4 py-2.5 rounded-xl border ${validationErrors.clientPhone ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-black'} focus:outline-none text-sm`}
                                                    />
                                                    {validationErrors.clientPhone && <span className="text-[10px] text-rose-500 font-bold">{validationErrors.clientPhone[0]}</span>}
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
                                            href={`https://wa.me/6281286056398?text=Halo%20HnH%20Consulting%2C%20saya%20ingin%20memproses%20order%20${generatedOrderId}%20layanan%20${selectedService}`}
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
            </div>
        </OrderContext.Provider>
    );
}

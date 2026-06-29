import React from 'react';

export default function MegaMenu({ isOpen, onSelectService }) {
    const handleLinkClick = (e, serviceName) => {
        e.preventDefault();
        if (onSelectService) {
            onSelectService(serviceName);
        }
    };

    return (
        <div
            className={`absolute top-full left-0 w-full bg-white border-b border-slate-200/60 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] transition-all duration-300 origin-top transform z-50 ${
                isOpen
                    ? 'opacity-100 scale-y-100 pointer-events-auto'
                    : 'opacity-0 scale-y-95 pointer-events-none'
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Column 1: Badan Usaha */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                                Badan Usaha
                            </h4>
                            <div className="h-0.5 w-8 bg-black mt-1.5 rounded-full"></div>
                        </div>
                        <ul className="flex flex-col gap-3 mt-1">
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendirian PT (Perseroan Terbatas)')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Pendirian PT
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendirian CV (Commanditaire Vennootschap)')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Pendirian CV
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'PT Perorangan')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative flex items-center">
                                        PT Perorangan
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                        <span className="ml-2 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-purple-600 bg-purple-100 rounded-full">
                                            New
                                        </span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendirian Yayasan & Perkumpulan')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Yayasan & Perkumpulan
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 2: Perizinan */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                                Perizinan
                            </h4>
                            <div className="h-0.5 w-8 bg-black mt-1.5 rounded-full"></div>
                        </div>
                        <ul className="flex flex-col gap-3 mt-1">
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'NIB & OSS (Nomor Induk Berusaha)')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        NIB & OSS
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Registrasi Izin PKP')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Izin PKP
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Izin Usaha Industri')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Izin Usaha Industri
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Registrasi Izin Edar BPOM/Kemenkes')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Izin Edar
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                        </ul>
                        <a
                            href="#"
                            onClick={(e) => handleLinkClick(e, 'Semua Layanan Perizinan')}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition duration-200 mt-2 self-start"
                        >
                            Lihat Semua
                            <span className="px-1.5 py-0.2 bg-black text-white text-[9px] rounded-full font-black tracking-widest">
                                ALL
                            </span>
                        </a>
                    </div>

                    {/* Column 3: Lainnya */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                                Lainnya
                            </h4>
                            <div className="h-0.5 w-8 bg-black mt-1.5 rounded-full"></div>
                        </div>
                        <ul className="flex flex-col gap-3 mt-1">
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Sewa Virtual Office')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Virtual Office
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendaftaran Merek & HAKI')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Merek & HAKI
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendaftaran Paten')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Paten
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a 
                                    href="#" 
                                    onClick={(e) => handleLinkClick(e, 'Pendaftaran Hak Cipta')}
                                    className="group flex items-center text-sm font-medium text-slate-700 hover:text-black transition-colors"
                                >
                                    <span className="relative">
                                        Hak Cipta
                                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
                                    </span>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Promo Banner - Right Side */}
                    <div className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-6">
                        <div>
                            <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                                Special Packages
                            </h4>
                            <div className="h-0.5 w-8 bg-emerald-400 mt-1.5 rounded-full"></div>
                        </div>
                        
                        <div className="flex flex-col gap-3 mt-1">
                            {/* Micro Card 1 */}
                            <a 
                                href="#" 
                                onClick={(e) => handleLinkClick(e, 'Paket PT + VO Jakarta')}
                                className="group flex flex-col p-3.5 rounded-2xl border border-slate-100 bg-gradient-to-br from-emerald-50/20 to-white hover:bg-black hover:border-black transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)]"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-950 group-hover:text-emerald-400 transition-colors">
                                        Paket PT + VO Jakarta
                                    </span>
                                    <span className="px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 rounded-full group-hover:bg-emerald-950 group-hover:text-emerald-300">
                                        Populer
                                    </span>
                                </div>
                                <span className="text-[11px] text-slate-500 group-hover:text-slate-400 transition-colors mt-1 font-medium">
                                    Domisili premium Jakarta & pendirian legalitas lengkap.
                                </span>
                            </a>

                            {/* Micro Card 2 */}
                            <a 
                                href="#" 
                                onClick={(e) => handleLinkClick(e, 'Paket CV + VO Jakarta')}
                                className="group flex flex-col p-3.5 rounded-2xl border border-slate-100 bg-gradient-to-br from-emerald-50/20 to-white hover:bg-black hover:border-black transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)]"
                            >
                                <span className="text-xs font-bold text-slate-950 group-hover:text-emerald-400 transition-colors">
                                    Paket CV + VO Jakarta
                                </span>
                                <span className="text-[11px] text-slate-500 group-hover:text-slate-400 transition-colors mt-1 font-medium">
                                    Solusi hemat untuk bisnis startup & UMKM lokal.
                                </span>
                            </a>

                            {/* Micro Card 3 */}
                            <a 
                                href="#" 
                                onClick={(e) => handleLinkClick(e, 'Paket PMA Lengkap')}
                                className="group flex flex-col p-3.5 rounded-2xl border border-slate-100 bg-gradient-to-br from-emerald-50/20 to-white hover:bg-black hover:border-black transition-all duration-300 shadow-[0_2px_10px_rgba(0,0,0,0.01)]"
                            >
                                <span className="text-xs font-bold text-slate-950 group-hover:text-emerald-400 transition-colors">
                                    Paket PMA Lengkap
                                </span>
                                <span className="text-[11px] text-slate-500 group-hover:text-slate-400 transition-colors mt-1 font-medium">
                                    Investasi asing aman, cepat, dan 100% legal terjamin.
                                </span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

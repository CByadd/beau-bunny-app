import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
    const { pathname } = useLocation();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (path: string) => pathname === path;

    const navLinks = [
        { label: 'Programs', path: '/programs' },
        { label: 'Curriculum', path: '/curriculum' },
        { label: 'About', path: '/about' },
        { label: 'Campus', path: '/campus' },
        { label: 'Contact', path: '/contact' },
    ];

    return (
        <>
            {/* Main Navbar */}
            <header className={`sticky top-0 z-50 w-full transition-all duration-500 ${
                scrolled
                    ? 'py-3 px-4 md:px-8'
                    : 'py-3 px-5 md:px-8'
            }`}>
                <div className={`mx-auto flex items-center justify-between border transition-all duration-500 ${
                    scrolled
                        ? 'max-w-6xl bg-white/75 backdrop-blur-2xl border-white/60 shadow-[0_20px_50px_rgba(0,37,70,0.15)] rounded-2xl py-3 px-6 md:px-8'
                        : 'max-w-7xl bg-transparent border-transparent shadow-none rounded-2xl py-3 px-4 md:px-6'
                }`}>
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780554525/Bea%20Bunny/w8kmzk1xhshkpmcrei4k.png" className="w-20 h-20 object-contain transition-all duration-300 group-hover:scale-110" alt="Beau Bunnys Logo" fetchPriority="high" loading="eager" />
                        <div className="flex flex-col">
                            <span className="font-black text-lg leading-none text-[#002546]"
                                style={{ fontFamily: "'Baloo 2', cursive" }}>
                                Beau Bunnys
                            </span>
                            <span className="text-[9px] font-black text-orange-500 uppercase tracking-[0.15em] hidden md:block">
                                Playschool • Salem
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-1.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-pill text-xs font-bold tracking-wide transition-all ${
                                    isActive(link.path)
                                        ? 'bg-[#002546] text-white shadow-sm'
                                        : 'text-gray-600 hover:text-[#002546] hover:bg-gray-100/50'
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Buttons */}
                    <div className="hidden md:flex items-center gap-2.5">
                        <a href="https://wa.me/916383121230" target="_blank"
                            className="flex items-center justify-center gap-2 h-[40px] w-[130px] rounded-xl font-bold text-xs text-white transition-all hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(37,211,102,0.25)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.35)]"
                            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="white" className="flex-shrink-0">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            WhatsApp
                        </a>
                        <Link to="/contact"
                            className="flex items-center justify-center gap-2 h-[40px] w-[130px] rounded-xl font-bold text-xs text-white transition-all hover:-translate-y-0.5 shadow-[0_4px_12px_rgba(255,159,28,0.25)] hover:shadow-[0_6px_20px_rgba(255,159,28,0.35)]"
                            style={{ background: 'linear-gradient(135deg, #FF9F1C, #FF7043)' }}>
                            <span className="material-symbols-outlined text-[15px] flex-shrink-0">calendar_month</span>
                            Book a Visit
                        </Link>
                    </div>

                    {/* Mobile menu toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden w-11 h-11 rounded-full bg-gray-50 border border-gray-100 text-gray-700 flex items-center justify-center outline-none focus:outline-none focus:ring-0 active:bg-gray-100"
                        aria-label="Toggle Menu"
                    >
                        <span className="material-symbols-outlined text-[22px]">{mobileOpen ? 'close' : 'menu'}</span>
                    </button>
                </div>

            {/* Backdrop overlay to close menu on click outside */}
            {mobileOpen && (
                <div 
                    className="fixed inset-0 bg-black/5 backdrop-blur-[1px] z-40 lg:hidden" 
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Menu */}
            <div className={`lg:hidden absolute top-[calc(100%+12px)] left-4 right-4 bg-white/95 backdrop-blur-2xl shadow-[0_24px_50px_rgba(0,37,70,0.18)] border border-white/60 rounded-2xl p-6 flex flex-col gap-3 z-50 transition-all duration-300 origin-top ${
                mobileOpen 
                    ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
                    : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'
            }`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setMobileOpen(false)}
                            className={`py-3 px-4 rounded-xl font-bold text-sm transition-all ${
                                isActive(link.path)
                                    ? 'bg-orange-50 text-orange-600'
                                    : 'text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="flex gap-3 mt-2">
                        <a href="https://wa.me/916383121230" className="flex-1 text-center py-3 rounded-xl font-bold text-sm text-white"
                            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                            WhatsApp
                        </a>
                        <Link to="/contact" onClick={() => setMobileOpen(false)}
                            className="flex-1 text-center py-3 rounded-xl font-bold text-sm text-white"
                            style={{ background: 'linear-gradient(135deg, #FF9F1C, #FF7043)' }}>
                            Book a Visit
                        </Link>
                    </div>
                </div>
            </header>
        </>
    );
};

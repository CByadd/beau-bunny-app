import { useLocation } from 'react-router-dom';

export const MobileNav = () => {
    const { hash, pathname } = useLocation();
    const isActive = (path: string, targetHash: string) =>
        (pathname === '/' && hash === targetHash) || pathname === path;

    const links = [
        { href: '/#', label: 'Home', icon: 'home', check: () => pathname === '/' && !hash },
        { href: '/#programs', label: 'Programs', icon: 'extension', check: () => isActive('/programs', '#programs') },
        { href: '/#curriculum', label: 'Learn', icon: 'menu_book', check: () => isActive('/curriculum', '#curriculum') },
        { href: '/#about', label: 'About', icon: 'info', check: () => isActive('/about', '#about') },
        { href: '/#contact', label: 'Contact', icon: 'phone', check: () => isActive('/contact', '#contact') },
    ];

    return (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 pb-safe pt-2 md:hidden border-t border-gray-100"
            style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', boxShadow: '0 -4px 24px rgba(0,37,70,0.08)' }}>
            {links.map((link, i) => {
                const active = link.check();
                return (
                    <a key={i} href={link.href}
                        className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-200 min-w-[56px] ${
                            active ? 'scale-95' : ''
                        }`}>
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-0.5 transition-all ${
                            active
                                ? 'shadow-md'
                                : 'bg-transparent'
                        }`}
                        style={active ? { background: 'linear-gradient(135deg, #FF9F1C, #FF7043)' } : {}}>
                            <span className={`material-symbols-outlined text-[22px] ${active ? 'text-white' : 'text-gray-500'}`}
                                style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>
                                {link.icon}
                            </span>
                        </div>
                        <span className={`text-[9px] font-black transition-all ${active ? 'text-orange-500' : 'text-gray-400'}`}>
                            {link.label}
                        </span>
                    </a>
                );
            })}
        </nav>
    );
};

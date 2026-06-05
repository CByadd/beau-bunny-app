import tnedIcon from '../assets/tned-icon.webp';
import logoImg from '../assets/logo.webp';

export const Footer = () => (
    <footer className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #001020 0%, #002546 50%, #0d1f3c 100%)' }}>
        {/* Decorative stars */}
        {Array.from({ length: 15 }).map((_, i) => (
            <div key={i} className="absolute rounded-full bg-white pointer-events-none"
                style={{
                    width: Math.random() * 2 + 1 + 'px',
                    height: Math.random() * 2 + 1 + 'px',
                    top: Math.random() * 100 + '%',
                    left: Math.random() * 100 + '%',
                    opacity: Math.random() * 0.4 + 0.1,
                    animation: `sparkle-anim ${2 + Math.random() * 3}s ease-in-out infinite`,
                    animationDelay: Math.random() * 3 + 's',
                }} />
        ))}

        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-20 pb-10 relative z-10">
            {/* Main footer grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                {/* Brand */}
                <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <img src={logoImg} width={77} height={96} className="h-24 w-[77px] rounded-sm object-contain" alt="Beau Bunnys Logo" />
                        <div>
                            <div className="font-black text-white text-2xl" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                Beau Bunnys
                            </div>
                            <div className="text-orange-400 text-xs font-bold uppercase tracking-widest">Play School • Salem</div>
                        </div>
                    </div>
                    <p className="text-blue-200 text-sm leading-relaxed mb-6 max-w-xs">
                        A TNED approved, Smart Kindergarten powered play school in Indira Nagar, Salem.
                        Backed by 30 years of excellence through Sai Kids Academy, Ammapet.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <a href="https://wa.me/916383121230" target="_blank"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:-translate-y-0.5"
                            style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            WhatsApp
                        </a>
                        <a href="tel:+919443378854"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white border border-white/20 hover:bg-white/10 transition-all hover:-translate-y-0.5">
                            <span className="material-symbols-outlined text-[16px]">phone</span>
                            94433 78854
                        </a>
                        <a href="tel:+916383121230"
                            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white border border-white/20 hover:bg-white/10 transition-all hover:-translate-y-0.5">
                            <span className="material-symbols-outlined text-[16px]">phone</span>
                            63831 21230
                        </a>
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
                    <div className="flex flex-col gap-3">
                        {[
                            { label: 'Our Programs', href: '/#programs' },
                            { label: 'Curriculum', href: '/#curriculum' },
                            { label: 'A Day at School', href: '/#day' },
                            { label: 'Why Choose Us', href: '/#campus' },
                            { label: 'About Us', href: '/#about' },
                        ].map((l, i) => (
                            <a key={i} href={l.href}
                                className="text-blue-300 hover:text-white text-sm font-medium flex items-center gap-2 group transition-all">
                                <span className="material-symbols-outlined text-[14px] text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity">arrow_forward</span>
                                {l.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-black text-white mb-5 text-sm uppercase tracking-wider">Contact</h4>
                    <div className="flex flex-col gap-4">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-orange-400 text-[20px] flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                            <p className="text-blue-200 text-sm">72/B Indira Nagar 3rd Cross Road,<br />Near Law College, Salem - 636008</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-emerald-400 text-[20px] flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>phone_in_talk</span>
                            <p className="text-blue-200 text-sm">94433 78854 / 63831 21230</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-blue-400 text-[20px] flex-shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                            <p className="text-blue-200 text-sm">Mon–Fri: 9:30 AM – 2:00 PM</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 pt-8">
                {/* Trust badges */}
                <div className="flex flex-wrap gap-3 justify-center mb-8">
                    {[
                        { icon: 'verified', label: 'TNED Approved' },
                        { icon: 'school', label: 'Smart Kindergarten' },
                        { icon: 'workspace_premium', label: '30+ Years' },
                        { icon: 'shield', label: 'Safe & Secure' },
                        { icon: 'photo_camera', label: 'Daily Updates' },
                    ].map((b, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/8 border border-white/10 text-xs text-blue-200 font-bold">
                            {b.label === 'TNED Approved' ? (
                                <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm">
                                    <img src={tnedIcon} className="w-full h-full object-contain" alt="TNED logo" />
                                </div>
                            ) : (
                                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                                    {b.icon}
                                </span>
                            )}
                            {b.label}
                        </div>
                    ))}
                </div>

                {/* Bottom row */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-blue-400 text-xs">
                    <div className="flex items-center gap-2">
                        {/* Row of mini bunnies */}
                        {['#FF5C5C', '#FF9F1C', '#10b981', '#3b82f6', '#9333ea'].map((color, i) => (
                            <svg key={i} viewBox="0 0 20 25" width="20" height="25" xmlns="http://www.w3.org/2000/svg"
                                className="bunny-bounce opacity-60" style={{ animationDelay: `${i * 0.2}s` }}>
                                <ellipse cx="7" cy="7" rx="3" ry="7" fill={color} />
                                <ellipse cx="13" cy="7" rx="3" ry="7" fill={color} />
                                <ellipse cx="10" cy="17" rx="8" ry="7" fill={color} />
                                <ellipse cx="10" cy="24" rx="7" ry="5" fill={color} opacity="0.7" />
                            </svg>
                        ))}
                    </div>
                    <p className="font-medium">
                        © {new Date().getFullYear()} Beau Bunnys Play School • Salem, Tamil Nadu
                    </p>
                    <p className="font-medium">
                        Affiliated: Smart Kindergarten (Learnware Solutions)
                    </p>
                </div>
            </div>
        </div>
    </footer>
);

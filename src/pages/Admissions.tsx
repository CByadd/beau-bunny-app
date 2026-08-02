import { useSEO } from '../hooks/useSEO';

const testimonials = [
    { name: 'Priya K.', rel: 'Parent of Kavya, Pre-KG', quote: 'My daughter looks forward to school every single morning. The teachers are so warm — it truly feels like family.', avatar: 'PK', color: '#FF5C5C', bg: 'linear-gradient(135deg, #fff0f0, #ffe4e4)' },
    { name: 'Ramesh V.', rel: 'Parent of Karthi, LKG', quote: 'We get photos every day on WhatsApp. Seeing our son happy and learning gives us so much confidence as parents.', avatar: 'RV', color: '#3b82f6', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },
    { name: 'Sunitha M.', rel: 'Parent of Dev, UKG', quote: 'Knowing it\'s a TNED approved school from the Sai Kids family gave us instant confidence to enroll. Best decision!', avatar: 'SM', color: '#10b981', bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' },
];

const BunnyHappy = ({ color }: { color: string }) => (
    <svg viewBox="0 0 40 50" width="40" height="50" xmlns="http://www.w3.org/2000/svg" className="bunny-wiggle">
        <ellipse cx="13" cy="12" rx="5" ry="11" fill={color} opacity="0.8" />
        <ellipse cx="13" cy="13" rx="3" ry="8" fill="#ffb3c6" />
        <ellipse cx="27" cy="12" rx="5" ry="11" fill={color} opacity="0.8" />
        <ellipse cx="27" cy="13" rx="3" ry="8" fill="#ffb3c6" />
        <ellipse cx="20" cy="28" rx="15" ry="14" fill={color} />
        <circle cx="15" cy="24" r="2.5" fill="#1a1c1f" />
        <circle cx="25" cy="24" r="2.5" fill="#1a1c1f" />
        <circle cx="15.8" cy="23" r="1.2" fill="white" />
        <circle cx="25.8" cy="23" r="1.2" fill="white" />
        <ellipse cx="20" cy="31" rx="2" ry="1.5" fill="#ff8fab" />
        <path d="M 15 35 Q 20 41 25 35" fill="none" stroke="#ff8fab" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="20" cy="44" rx="13" ry="9" fill={color} opacity="0.8" />
    </svg>
);

export const Admissions = () => {
    useSEO(
        'Admissions Open & Contact Us | Beau Bunnys Play School Salem',
        'Admissions open for Playgroup, Pre-KG, LKG, UKG and Day Care at Beau Bunnys Play School in Indira Nagar, Salem. Call +91 94433 78854 or visit our campus today!'
    );
    const currentYear = new Date().getFullYear();
    const nextYearShort = (currentYear + 1).toString().slice(-2);
    return (
        <div id="contact" className="w-full">
            {/* Testimonials */}
            <section className="py-24 px-5 md:px-8 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #fff8f0 0%, #fdf4ff 100%)' }}>
                <div className="blob-bg blob-pink float-1" style={{ width: 350, height: 350, top: '-60px', right: '-40px' }} />
                <div className="blob-bg blob-orange float-3" style={{ width: 280, height: 280, bottom: '-40px', left: '-20px' }} />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="section-label section-label-pink mx-auto w-fit">
                            💬 Happy Families
                        </div>
                        <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            What Parents{' '}
                            <span className="gradient-text-orange">Say</span>
                        </h2>
                        <p className="text-gray-500">Real stories from Salem families who trust Beau Bunnys</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial-card reveal" style={{ animationDelay: `${i * 0.12}s` }}>
                                {/* Stars */}
                                <div className="flex gap-1 text-amber-400 text-lg mb-4">
                                    {'★★★★★'.split('').map((s, j) => <span key={j}>{s}</span>)}
                                </div>

                                <p className="text-gray-600 italic mb-6 leading-relaxed flex-grow relative z-10">"{t.quote}"</p>

                                <div className="flex items-center gap-3">
                                    {/* Avatar */}
                                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white shadow-lg"
                                        style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}>
                                        {t.avatar}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-[#002546]" style={{ fontFamily: "'Baloo 2', cursive" }}>{t.name}</h4>
                                        <p className="text-xs text-gray-400 font-medium">{t.rel}</p>
                                    </div>
                                    <div className="ml-auto">
                                        <BunnyHappy color={t.color} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-24 px-5 md:px-8 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #001a3a 0%, #002546 50%, #0d3060 100%)' }}>
                {/* Stars */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="absolute rounded-full bg-white"
                            style={{
                                width: Math.random() * 3 + 1 + 'px',
                                height: Math.random() * 3 + 1 + 'px',
                                top: Math.random() * 100 + '%',
                                left: Math.random() * 100 + '%',
                                opacity: Math.random() * 0.5 + 0.1,
                                animation: `sparkle-anim ${2 + Math.random() * 2}s ease-in-out infinite`,
                                animationDelay: Math.random() * 2 + 's',
                            }} />
                    ))}
                </div>

                {/* Blob decorations */}
                <div className="blob-bg blob-blue float-2" style={{ width: 300, height: 300, top: '-50px', right: '10%', opacity: 0.08 }} />
                <div className="blob-bg blob-purple float-4" style={{ width: 250, height: 250, bottom: '-40px', left: '5%', opacity: 0.08 }} />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        {/* Admission open badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500 text-white text-sm font-black mb-6 animate-pulse-ring">
                            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                            Admissions Open {currentYear}-{nextYearShort}
                        </div>
                        <h2 className="font-black text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            Come Visit Us! 🐰
                        </h2>
                        <p className="text-blue-200 text-lg">We'd love to meet your little one and show you our school</p>
                    </div>

                    {/* Contact cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                        {[
                            {
                                icon: 'location_on',
                                title: 'Our Address',
                                lines: ['72/B Indira Nagar 3rd Cross Road,', 'Near Law College, Salem - 636008'],
                                color: '#ec4899',
                                action: null
                            },
                            {
                                icon: 'phone_in_talk',
                                title: 'Call / WhatsApp',
                                lines: ['94433 78854', '63831 21230'],
                                color: '#10b981',
                                action: { label: 'Call Now', href: 'tel:+919443378854' }
                            },
                            {
                                icon: 'schedule',
                                title: 'School Hours',
                                lines: ['Monday – Friday', '9:30 AM – 2:00 PM'],
                                color: '#3b82f6',
                                action: null
                            },
                        ].map((c, i) => (
                            <div key={i} className="reveal bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-8 text-center hover:bg-white/15 transition-all duration-300 hover:-translate-y-1" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-white/20"
                                    style={{ background: c.color + '25' }}>
                                    <span className="material-symbols-outlined text-[28px]" style={{ color: c.color, fontVariationSettings: "'FILL' 1" }}>
                                        {c.icon}
                                    </span>
                                </div>
                                <h4 className="font-black text-white uppercase tracking-wider text-xs mb-3">{c.title}</h4>
                                {c.lines.map((line, j) => (
                                    <p key={j} className={`font-bold ${j === 0 ? 'text-white text-lg' : 'text-blue-300 text-sm mt-1'}`}>{line}</p>
                                ))}
                                {c.action && (
                                    <a href={c.action.href} className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full text-sm font-bold text-white border border-white/30 hover:bg-white/20 transition-all">
                                        {c.action.label}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="https://wa.me/916383121230" target="_blank" className="btn-whatsapp">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Chat on WhatsApp
                        </a>
                        <a href="tel:+919443378854" className="btn-primary">
                            <span className="material-symbols-outlined text-[18px]">phone</span>
                            Call: 94433 78854
                        </a>
                        <a href="tel:+916383121230" className="btn-primary">
                            <span className="material-symbols-outlined text-[18px]">phone</span>
                            Call: 63831 21230
                        </a>
                        <a href="https://maps.app.goo.gl/1vdNjbjBFg6fEuBM9?g_st=ac" target="_blank" className="btn-secondary">
                            <span className="material-symbols-outlined text-[18px] text-blue-500">map</span>
                            Get Directions
                        </a>
                    </div>

                    {/* Bottom tagline */}
                    <div className="text-center mt-16 text-blue-300 text-sm">
                        <div className="flex justify-center items-center gap-2 mb-2">
                            <svg viewBox="0 0 30 38" width="30" height="38" xmlns="http://www.w3.org/2000/svg" className="bunny-bounce opacity-70">
                                <ellipse cx="10" cy="9" rx="4" ry="9" fill="white" opacity="0.5" />
                                <ellipse cx="20" cy="9" rx="4" ry="9" fill="white" opacity="0.5" />
                                <ellipse cx="15" cy="23" rx="12" ry="11" fill="white" opacity="0.4" />
                                <ellipse cx="15" cy="34" rx="10" ry="8" fill="white" opacity="0.3" />
                            </svg>
                            <span className="font-bold">Every child deserves to start their journey with joy 🌟</span>
                        </div>
                        <p>72/B Indira Nagar 3rd Cross Road, Near Law College, Salem - 636008</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

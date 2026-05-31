import { useEffect, useRef } from 'react';
import { Curriculum } from '../components/Curriculum';
import { Stats } from '../components/Stats';
import { Day } from '../components/Day';
import { About } from './About';
import { Programs } from './Programs';
import { Campus } from './Campus';
import { Admissions } from './Admissions';

/* ─── Hero Bunny SVG ─────────────────────────────────── */
const HeroBunny = () => (
    <svg viewBox="0 0 220 280" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
        <ellipse cx="72" cy="62" rx="20" ry="54" fill="#f0f0f0" />
        <ellipse cx="72" cy="64" rx="11" ry="42" fill="#ffc8d8" />
        <ellipse cx="148" cy="62" rx="20" ry="54" fill="#f0f0f0" className="ear-wiggle" style={{ transformOrigin: '148px 116px', animationDelay: '0.4s' }} />
        <ellipse cx="148" cy="64" rx="11" ry="42" fill="#ffc8d8" />
        <ellipse cx="110" cy="122" rx="58" ry="56" fill="white" />
        <ellipse cx="110" cy="122" rx="58" ry="56" fill="none" stroke="#e8e8e8" strokeWidth="1.5" />
        <ellipse cx="82" cy="136" rx="14" ry="9" fill="#ffb3c6" opacity="0.45" />
        <ellipse cx="138" cy="136" rx="14" ry="9" fill="#ffb3c6" opacity="0.45" />
        <ellipse cx="93" cy="115" rx="9" ry="10" fill="#1e293b" />
        <ellipse cx="127" cy="115" rx="9" ry="10" fill="#1e293b" />
        <circle cx="96" cy="111" r="3.5" fill="white" />
        <circle cx="130" cy="111" r="3.5" fill="white" />
        <circle cx="97.5" cy="112.5" r="1.5" fill="white" opacity="0.6" />
        <circle cx="131.5" cy="112.5" r="1.5" fill="white" opacity="0.6" />
        <ellipse cx="110" cy="132" rx="5.5" ry="4" fill="#ff8fab" />
        <path d="M 98 141 Q 110 153 122 141" fill="none" stroke="#ff8fab" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="58" y1="128" x2="95" y2="132" stroke="#d4d4d4" strokeWidth="1.3" />
        <line x1="58" y1="137" x2="95" y2="135" stroke="#d4d4d4" strokeWidth="1.3" />
        <line x1="125" y1="132" x2="162" y2="128" stroke="#d4d4d4" strokeWidth="1.3" />
        <line x1="125" y1="135" x2="162" y2="137" stroke="#d4d4d4" strokeWidth="1.3" />
        <ellipse cx="110" cy="212" rx="46" ry="55" fill="white" />
        <ellipse cx="110" cy="212" rx="46" ry="55" fill="none" stroke="#e8e8e8" strokeWidth="1.5" />
        <path d="M 68 205 Q 67 232 72 252 L 148 252 Q 153 232 152 205 Z" fill="#002546" opacity="0.92" />
        <rect x="92" y="188" width="36" height="38" rx="6" fill="#002546" opacity="0.92" />
        <polygon points="110,198 112.5,205 120,205 114,210 116.5,217 110,213 103.5,217 106,210 100,205 107.5,205" fill="#F4D03F" />
        <ellipse cx="66" cy="218" rx="14" ry="32" fill="white" stroke="#e8e8e8" strokeWidth="1.5" transform="rotate(-18 66 218)" />
        <ellipse cx="154" cy="210" rx="14" ry="32" fill="white" stroke="#e8e8e8" strokeWidth="1.5" transform="rotate(28 154 210)" className="bunny-waving" style={{ transformOrigin: '154px 180px' }} />
        <ellipse cx="90" cy="265" rx="22" ry="12" fill="white" stroke="#e8e8e8" strokeWidth="1.5" />
        <ellipse cx="130" cy="265" rx="22" ry="12" fill="white" stroke="#e8e8e8" strokeWidth="1.5" />
        <rect x="78" y="88" width="64" height="12" rx="3" fill="#002546" />
        <polygon points="110,66 144,86 110,96 76,86" fill="#002546" />
        <line x1="144" y1="86" x2="154" y2="108" stroke="#F4D03F" strokeWidth="3" />
        <circle cx="154" cy="111" r="5" fill="#F4D03F" />
    </svg>
);

/* ─── Floating stat pill ────────────────────────────── */
const StatPill = ({ icon, value, label, className }: { icon: string; value: string; label: string; className: string }) => (
    <div className={`absolute glass-panel rounded-2xl px-4 py-3 shadow-xl border border-white/80 flex items-center gap-3 ${className}`}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/80 shadow-sm flex-shrink-0">
            <span className="material-symbols-outlined text-[18px] text-[#002546]" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        </div>
        <div>
            <div className="text-[13px] font-black text-gray-900 leading-tight">{value}</div>
            <div className="text-[10px] text-gray-500 font-semibold leading-tight">{label}</div>
        </div>
    </div>
);

/* ─── Decorative SVG line ───────────────────────────── */
const WavyRule = () => (
    <svg width="160" height="8" viewBox="0 0 160 8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 4 C20 0 40 8 60 4 C80 0 100 8 120 4 C140 0 155 6 160 4" stroke="#FF9F1C" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
);

export const Home = () => {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            document.querySelectorAll('.parallax-layer').forEach(layer => {
                const l = layer as HTMLElement;
                const speed = parseFloat(l.getAttribute('data-speed') || '0');
                const x = (e.clientX / window.innerWidth - 0.5) * speed * 50;
                const y = (e.clientY / window.innerHeight - 0.5) * speed * 50;
                l.style.transform = `translate(${x}px, ${y}px)`;
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
            { threshold: 0.1 }
        );
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="flex-grow w-full flex flex-col">

            {/* ══════════════════════════════════════════════════════
                HERO
            ══════════════════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex items-center overflow-hidden"
                style={{ background: 'linear-gradient(150deg, #fafbff 0%, #f5f0ff 40%, #fff8f0 100%)' }}
            >
                {/* Dot grid */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, #002546 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.025 }} />

                {/* Ambient glows */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(255,159,28,0.13) 0%, transparent 70%)', transform: 'translate(200px,-180px)' }} />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(147,51,234,0.09) 0%, transparent 70%)', transform: 'translate(-140px,140px)' }} />

                {/* Spinning rings on the right side */}
                <div className="absolute right-[8%] top-[12%] w-64 h-64 rounded-full border border-dashed border-orange-200/50 animate-rotate-slow pointer-events-none hidden lg:block" />
                <div className="absolute right-[10%] top-[10%] w-80 h-80 rounded-full border border-purple-200/30 pointer-events-none hidden lg:block"
                    style={{ animation: 'rotate-slow 30s linear infinite reverse' }} />

                <div className="max-w-7xl mx-auto px-6 md:px-10 py-24 w-full relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">

                        {/* ────────────────────────────────
                            TEXT AREA
                        ──────────────────────────────── */}
                        <div className="flex flex-col gap-8 text-center lg:text-left order-2 lg:order-1 parallax-layer" data-speed="0.2">

                            {/* ── Eyebrow label ── */}
                            <div className="animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
                                <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[10.5px] font-extrabold uppercase tracking-[0.12em] border shadow-sm transition-all hover:shadow"
                                    style={{ background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', borderColor: '#fde68a', color: '#92400e' }}>
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                                    </span>
                                    Admissions Open · 2025 – 26
                                </span>
                            </div>

                            {/* ── Headline block ── */}
                            <div className="animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
                                {/* Pre-line flourish */}
                                <div className="flex items-center gap-2 mb-3.5 justify-center lg:justify-start">
                                    <span className="text-amber-500 text-[12px] animate-pulse">✦</span>
                                    <span className="text-[10px] font-black uppercase tracking-[0.24em] text-orange-500">Salem's Premier Playschool</span>
                                    <span className="text-amber-500 text-[12px] animate-pulse">✦</span>
                                </div>

                                <h1 className="leading-[1.12] tracking-tight text-[#0f1a2e]"
                                    style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800 }}>
                                    {/* Line 1 — regular weight */}
                                    <span className="block font-bold text-[#0f1a2e]">Where Little</span>

                                    {/* Line 2 — italic orange */}
                                    <span className="relative inline-block mt-0.5">
                                        <em className="not-italic gradient-text-orange" style={{ fontStyle: 'italic', WebkitTextFillColor: 'unset' }}>
                                            <span className="gradient-text-orange" style={{ fontStyle: 'italic' }}>Bunnies</span>
                                        </em>
                                        <svg className="absolute -bottom-0.5 left-0 w-full overflow-visible" height="6" viewBox="0 0 200 6" preserveAspectRatio="none">
                                            <path d="M2,5 C40,1 80,5 120,3 C160,1 185,4 198,3"
                                                fill="none" stroke="#FF9F1C" strokeWidth="2" strokeLinecap="round" />
                                        </svg>
                                    </span>

                                    {/* Line 3 */}
                                    <span className="block mt-0.5">
                                        <span className="text-[#0f1a2e]">Learn, Play &amp; Grow!</span>
                                    </span>
                                </h1>

                                {/* ── Wavy rule ── */}
                                <div className="mt-3.5 flex justify-center lg:justify-start">
                                    <WavyRule />
                                </div>
                            </div>

                            {/* ── Description ── */}
                            <p className="text-gray-500 text-[14.5px] leading-[1.75] max-w-md mx-auto lg:mx-0 animate-fade-in-up"
                                style={{ animationDelay: '0.3s' }}>
                                A bright, government-approved playschool in Salem — backed by{' '}
                                <span className="font-bold text-[#002546]">30 years of educational excellence</span>{' '}
                                through Sai Kids Academy, Ammapet.
                            </p>

                            {/* ── Trust badges ── */}
                            <div className="flex flex-wrap gap-2 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
                                {[
                                    { icon: 'verified', label: 'TNED Approved', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
                                    { icon: 'workspace_premium', label: '30 Yrs Trust', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
                                    { icon: 'school', label: 'Smart Curriculum', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
                                ].map((b, i) => (
                                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border"
                                        style={{ color: b.color, background: b.bg, borderColor: b.border }}>
                                        <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>{b.icon}</span>
                                        {b.label}
                                    </span>
                                ))}
                            </div>

                            {/* ── CTA buttons ── */}
                            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                                <a href="/#contact" className="btn-primary">
                                    <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                                    Book a Free Visit
                                </a>
                                <a href="https://wa.me/919443378854" target="_blank" className="btn-whatsapp">
                                    <svg width="17" height="17" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    WhatsApp Us
                                </a>
                                <a href="tel:+919443378854" className="btn-secondary">
                                    <span className="material-symbols-outlined text-[17px] text-[#002546]">call</span>
                                    Call Now
                                </a>
                            </div>

                            {/* ── Program row ── */}
                            <div className="animate-fade-in-up pt-1 border-t border-gray-100" style={{ animationDelay: '0.48s' }}>
                                <p className="text-[10px] font-black uppercase tracking-[0.18em] text-gray-400 mb-3 text-center lg:text-left">
                                    Programs Offered
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                                    {[
                                        { label: 'Playgroup', icon: 'child_care', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
                                        { label: 'Pre-KG', icon: 'brush', color: '#ea580c', bg: '#fff7ed', border: '#fdba74' },
                                        { label: 'LKG', icon: 'menu_book', color: '#2563eb', bg: '#eff6ff', border: '#93c5fd' },
                                        { label: 'UKG', icon: 'school', color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
                                        { label: 'Day Care', icon: 'home_work', color: '#7c3aed', bg: '#f5f3ff', border: '#c4b5fd' },
                                    ].map((p, i) => (
                                        <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border transition-transform hover:scale-105 cursor-default"
                                            style={{ color: p.color, background: p.bg, borderColor: p.border }}>
                                            <span className="material-symbols-outlined text-[12px]">{p.icon}</span>
                                            {p.label}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ────────────────────────────────
                            BUNNY VISUAL
                        ──────────────────────────────── */}
                        <div className="flex justify-center items-center relative order-1 lg:order-2 parallax-layer" data-speed="0.35">
                            <div className="absolute w-[340px] h-[340px] md:w-[420px] md:h-[420px] rounded-full border-2 border-dashed border-orange-200/50 animate-rotate-slow" />
                            <div className="absolute w-[290px] h-[290px] md:w-[360px] md:h-[360px] rounded-full"
                                style={{ background: 'radial-gradient(circle, rgba(255,159,28,0.08) 0%, rgba(147,51,234,0.06) 60%, transparent 80%)' }} />
                            <div className="relative bunny-float">
                                <div className="w-[260px] h-[320px] md:w-[310px] md:h-[375px] rounded-[2.5rem] relative overflow-visible"
                                    style={{ background: 'linear-gradient(145deg,#fff6ee,#f8f0ff)', boxShadow: '0 32px 80px rgba(0,37,70,0.12),0 8px 24px rgba(255,159,28,0.15)', border: '2px solid rgba(255,255,255,0.9)' }}>
                                    <HeroBunny />
                                </div>
                                <StatPill icon="verified" value="TNED Approved" label="Govt. of Tamil Nadu" className="float-1 -left-16 top-10 hidden md:flex" />
                                <StatPill icon="group" value="Expert Teachers" label="Trained & Verified" className="float-3 -right-16 top-14 hidden md:flex" />
                                <StatPill icon="workspace_premium" value="30+ Years" label="of Excellence" className="float-2 -left-14 bottom-16 hidden md:flex" />
                                <StatPill icon="photo_camera" value="Daily Updates" label="Photos on WhatsApp" className="float-4 -right-14 bottom-8 hidden md:flex" />
                            </div>
                        </div>
                    </div>

                    {/* Scroll cue */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Explore</span>
                        <div className="w-5 h-8 border border-gray-300 rounded-full flex justify-center pt-1.5">
                            <div className="w-1 h-1.5 bg-orange-400 rounded-full animate-bounce" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
                VISION STRIP
            ══════════════════════════════════════════════════════ */}
            <section className="py-16 px-6 md:px-10 bg-white border-b border-gray-100">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: 'nature', title: 'Rooted in Nature', desc: 'Organic play materials and outdoor garden time to connect children with the natural world.', color: '#059669', accent: '#ecfdf5' },
                        { icon: 'extension', title: 'Playful Discovery', desc: 'Curriculum designed as quests and puzzles — making every lesson an exciting adventure.', color: '#2563eb', accent: '#eff6ff' },
                        { icon: 'favorite', title: 'Emotional Security', desc: 'Warm, responsive caregiving ensuring every child feels fully safe, loved, and confident.', color: '#ea580c', accent: '#fff7ed' },
                    ].map((item, i) => (
                        <div key={i} className="reveal group flex gap-5 items-start p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 bg-white"
                            style={{ animationDelay: `${i * 0.12}s` }}>
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                                style={{ background: item.accent }}>
                                <span className="material-symbols-outlined text-[22px]" style={{ color: item.color, fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                            </div>
                            <div>
                                <h4 className="font-black text-[#0f1a2e] text-[15px] mb-1" style={{ fontFamily: "'Baloo 2', cursive" }}>{item.title}</h4>
                                <p className="text-gray-400 text-[13px] leading-relaxed">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <Programs />
            <Curriculum />
            <Stats />
            <Day />
            <Campus />
            <About />
            <Admissions />
        </div>
    );
};

import { useEffect, useRef } from 'react';
import { Curriculum } from '../components/Curriculum';
import { Stats } from '../components/Stats';
import { Day } from '../components/Day';
import { About } from './About';
import { Programs } from './Programs';
import { Campus } from './Campus';
import { Admissions } from './Admissions';

/* ─── Scene Illustration ───────────────────────────── */
const HeroScene = () => (
    <svg viewBox="0 0 480 520" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Sky gradient backdrop */}
        <defs>
            <radialGradient id="skyGlow" cx="60%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#FFF3DC" />
                <stop offset="100%" stopColor="#FFE8B8" />
            </radialGradient>
            <radialGradient id="grassGlow" cx="50%" cy="100%" r="60%">
                <stop offset="0%" stopColor="#C8F0A0" />
                <stop offset="100%" stopColor="#A8DC80" />
            </radialGradient>
        </defs>

        {/* Ground */}
        <ellipse cx="240" cy="490" rx="230" ry="40" fill="#A8DC80" opacity="0.5" />
        <ellipse cx="240" cy="485" rx="210" ry="28" fill="#C8F0A0" opacity="0.6" />

        {/* Flowers left */}
        <circle cx="52" cy="430" r="10" fill="#FF5C5C" opacity="0.8" />
        <rect x="50" y="430" width="4" height="30" rx="2" fill="#6DBE45" />
        <circle cx="80" cy="418" r="8" fill="#FF9F1C" opacity="0.9" />
        <rect x="78" y="418" width="4" height="28" rx="2" fill="#6DBE45" />
        <circle cx="36" cy="442" r="6" fill="#FFD700" opacity="0.9" />
        <rect x="34" y="442" width="4" height="20" rx="2" fill="#6DBE45" />

        {/* Flowers right */}
        <circle cx="428" cy="425" r="10" fill="#FF9F1C" opacity="0.8" />
        <rect x="426" y="425" width="4" height="30" rx="2" fill="#6DBE45" />
        <circle cx="450" cy="438" r="7" fill="#FF5C5C" opacity="0.85" />
        <rect x="448" y="438" width="4" height="24" rx="2" fill="#6DBE45" />

        {/* Clouds */}
        <g opacity="0.85" className="floating-cloud">
            <ellipse cx="80" cy="80" rx="38" ry="20" fill="white" />
            <ellipse cx="55" cy="88" rx="22" ry="16" fill="white" />
            <ellipse cx="105" cy="88" rx="24" ry="16" fill="white" />
        </g>
        <g opacity="0.7" className="floating-cloud-2">
            <ellipse cx="380" cy="60" rx="44" ry="22" fill="white" />
            <ellipse cx="350" cy="68" rx="24" ry="16" fill="white" />
            <ellipse cx="408" cy="70" rx="28" ry="18" fill="white" />
        </g>

        {/* Sun */}
        <circle cx="390" cy="95" r="34" fill="#FFD700" opacity="0.25" />
        <circle cx="390" cy="95" r="24" fill="#FFD700" opacity="0.5" />
        <circle cx="390" cy="95" r="16" fill="#FFBE00" />

        {/* Building / school */}
        <rect x="155" y="240" width="170" height="210" rx="8" fill="#FFF8EE" stroke="#F0D090" strokeWidth="2" />
        <rect x="175" y="200" width="130" height="50" rx="6" fill="#FF9F1C" opacity="0.9" />
        <polygon points="175,200 240,155 305,200" fill="#e07b00" />
        {/* Door */}
        <rect x="210" y="380" width="60" height="70" rx="8" fill="#002546" opacity="0.85" />
        <circle cx="262" cy="415" r="4" fill="#FFD700" />
        {/* Windows */}
        <rect x="172" y="280" width="46" height="40" rx="5" fill="#B8E0FF" stroke="#90C0F0" strokeWidth="1.5" />
        <rect x="262" y="280" width="46" height="40" rx="5" fill="#B8E0FF" stroke="#90C0F0" strokeWidth="1.5" />
        <line x1="195" y1="280" x2="195" y2="320" stroke="#90C0F0" strokeWidth="1.2" />
        <line x1="172" y1="300" x2="218" y2="300" stroke="#90C0F0" strokeWidth="1.2" />
        <line x1="285" y1="280" x2="285" y2="320" stroke="#90C0F0" strokeWidth="1.2" />
        <line x1="262" y1="300" x2="308" y2="300" stroke="#90C0F0" strokeWidth="1.2" />
        {/* Sign */}
        <rect x="185" y="340" width="110" height="28" rx="6" fill="#002546" />
        <text x="240" y="360" textAnchor="middle" fill="#FFD700" fontSize="11" fontWeight="bold" fontFamily="sans-serif">BEAU BUNNYS</text>

        {/* Bunny A — left foreground, standing */}
        <g className="bunny-float" style={{ transformOrigin: '130px 400px' }}>
            {/* Ears */}
            <ellipse cx="116" cy="330" rx="9" ry="22" fill="#F5F5F5" />
            <ellipse cx="116" cy="330" rx="5" ry="16" fill="#FFC8D8" />
            <ellipse cx="136" cy="326" rx="9" ry="22" fill="#F5F5F5" className="ear-wiggle" style={{ transformOrigin: '136px 348px' }} />
            <ellipse cx="136" cy="326" rx="5" ry="16" fill="#FFC8D8" />
            {/* Head */}
            <ellipse cx="126" cy="365" rx="26" ry="24" fill="white" />
            {/* Blush */}
            <ellipse cx="113" cy="372" rx="7" ry="5" fill="#FFB3C6" opacity="0.5" />
            <ellipse cx="139" cy="372" rx="7" ry="5" fill="#FFB3C6" opacity="0.5" />
            {/* Eyes */}
            <circle cx="118" cy="360" r="4.5" fill="#1e293b" />
            <circle cx="134" cy="360" r="4.5" fill="#1e293b" />
            <circle cx="119.5" cy="358.5" r="2" fill="white" />
            <circle cx="135.5" cy="358.5" r="2" fill="white" />
            {/* Nose */}
            <ellipse cx="126" cy="370" rx="2.5" ry="2" fill="#FF8FAB" />
            {/* Smile */}
            <path d="M 120 376 Q 126 382 132 376" fill="none" stroke="#FF8FAB" strokeWidth="1.8" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="126" cy="415" rx="22" ry="26" fill="white" />
            {/* Scarf */}
            <rect x="108" y="387" width="36" height="10" rx="5" fill="#FF9F1C" opacity="0.9" />
            {/* Arms */}
            <ellipse cx="104" cy="405" rx="9" ry="18" fill="white" transform="rotate(-20 104 405)" />
            <ellipse cx="148" cy="400" rx="9" ry="18" fill="white" transform="rotate(20 148 400)" className="bunny-waving" style={{ transformOrigin: '148px 388px' }} />
            {/* Feet */}
            <ellipse cx="115" cy="440" rx="13" ry="8" fill="#F0F0F0" />
            <ellipse cx="137" cy="440" rx="13" ry="8" fill="#F0F0F0" />
        </g>

        {/* Bunny B — right foreground, smaller, sitting with book */}
        <g className="bunny-reading" style={{ transformOrigin: '345px 415px', animationDelay: '0.5s' }}>
            {/* Ears */}
            <ellipse cx="334" cy="348" rx="7" ry="18" fill="#F0E8FF" />
            <ellipse cx="334" cy="348" rx="4" ry="12" fill="#E8C8FF" />
            <ellipse cx="350" cy="346" rx="7" ry="18" fill="#F0E8FF" />
            <ellipse cx="350" cy="346" rx="4" ry="12" fill="#E8C8FF" />
            {/* Head */}
            <ellipse cx="342" cy="378" rx="22" ry="20" fill="#F0E8FF" />
            {/* Eyes */}
            <circle cx="335" cy="373" r="3.5" fill="#1e293b" />
            <circle cx="349" cy="373" r="3.5" fill="#1e293b" />
            <circle cx="336.5" cy="371.5" r="1.5" fill="white" />
            <circle cx="350.5" cy="371.5" r="1.5" fill="white" />
            {/* Blush */}
            <ellipse cx="330" cy="379" rx="5" ry="4" fill="#FFB3C6" opacity="0.5" />
            <ellipse cx="354" cy="379" rx="5" ry="4" fill="#FFB3C6" opacity="0.5" />
            {/* Nose */}
            <ellipse cx="342" cy="381" rx="2" ry="1.5" fill="#FF8FAB" />
            {/* Body */}
            <ellipse cx="342" cy="415" rx="20" ry="22" fill="#F0E8FF" />
            {/* Book in hands */}
            <rect x="320" y="420" width="44" height="30" rx="4" fill="white" stroke="#9333ea" strokeWidth="1.5" />
            <line x1="342" y1="420" x2="342" y2="450" stroke="#9333ea" strokeWidth="1.2" />
            <line x1="324" y1="430" x2="340" y2="430" stroke="#9333ea" strokeWidth="0.8" opacity="0.5" />
            <line x1="324" y1="436" x2="340" y2="436" stroke="#9333ea" strokeWidth="0.8" opacity="0.5" />
            <line x1="344" y1="430" x2="362" y2="430" stroke="#9333ea" strokeWidth="0.8" opacity="0.5" />
        </g>

        {/* Stars / sparkles scattered */}
        <g className="sparkle" style={{ top: '18%', left: '22%' }}>
            <polygon points="100,32 104,42 115,42 107,48 110,58 100,52 90,58 93,48 85,42 96,42" fill="#FFD700" opacity="0.7" transform="scale(0.5) translate(100,20)" />
        </g>
        <circle cx="168" cy="168" r="4" fill="#FF9F1C" opacity="0.5" className="sparkle" />
        <circle cx="310" cy="140" r="3" fill="#FF5C5C" opacity="0.6" className="sparkle" style={{ animationDelay: '0.6s' }} />
        <circle cx="76" cy="200" r="3.5" fill="#FFD700" opacity="0.6" className="sparkle" style={{ animationDelay: '1.2s' }} />
    </svg>
);

const WhatsAppIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

export const Home = () => {
    const heroRef = useRef<HTMLDivElement>(null);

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
                HERO  — full-bleed warm split layout
            ══════════════════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #FFFBF0 0%, #FFF5E0 55%, #FFF9F0 100%)' }}
            >
                {/* Subtle texture overlay */}
                <div className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle, rgba(255,159,28,0.06) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

                {/* Large warm glow top-right */}
                <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(255,200,60,0.18) 0%, rgba(255,159,28,0.08) 45%, transparent 70%)' }} />
                {/* Soft teal accent bottom-left */}
                <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(100,210,160,0.12) 0%, transparent 65%)' }} />

                <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-0 items-stretch min-h-[92vh]">

                        {/* ── LEFT: Text column ── */}
                        <div className="flex flex-col justify-center gap-7 py-20 lg:py-28 text-center lg:text-left order-2 lg:order-1 lg:pr-14">

                            {/* Admissions live badge */}
                            <div className="animate-fade-in-up flex justify-center lg:justify-start" style={{ animationDelay: '0s' }}>
                                <span className="inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-[0.1em] shadow-sm"
                                    style={{ background: 'linear-gradient(135deg, #002546, #0d4080)', color: 'white' }}>
                                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/20">
                                        <span className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
                                        </span>
                                    </span>
                                    Admissions Open &mdash; 2025&ndash;26
                                </span>
                            </div>

                            {/* Headline */}
                            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                <h1 className="text-[#0f1a2e] leading-[1.08] tracking-tight"
                                    style={{ fontFamily: "'Baloo 2', cursive", fontWeight: 800, fontSize: 'clamp(2.6rem, 5.5vw, 4.2rem)' }}>
                                    <span className="block">A Place Where</span>
                                    <span className="block relative w-fit mx-auto lg:mx-0 mt-1">
                                        <span style={{
                                            background: 'linear-gradient(135deg, #FF9F1C 0%, #e07b00 100%)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                        }}>
                                            Every Child
                                        </span>
                                        {/* Hand-drawn underline */}
                                        <svg className="absolute -bottom-1 left-0 w-full" height="8" viewBox="0 0 300 8" preserveAspectRatio="none">
                                            <path d="M4,6 C60,1 120,7 180,4 C240,1 280,6 296,5"
                                                fill="none" stroke="#FF9F1C" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
                                        </svg>
                                    </span>
                                    <span className="block mt-1">Shines Bright</span>
                                </h1>
                            </div>

                            {/* Description */}
                            <p className="text-gray-600 leading-[1.8] max-w-[440px] mx-auto lg:mx-0 animate-fade-in-up"
                                style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.05rem)', animationDelay: '0.2s' }}>
                                Salem's most trusted playschool — TNED approved, Smart Kindergarten powered,
                                and backed by <strong className="text-[#002546] font-extrabold">30&nbsp;years of excellence</strong> through Sai Kids Academy, Ammapet.
                            </p>

                            {/* Trust chips */}
                            <div className="flex flex-wrap gap-2.5 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.28s' }}>
                                {[
                                    { icon: 'verified', label: 'TNED Approved', color: '#065f46', bg: '#d1fae5', border: '#6ee7b7' },
                                    { icon: 'workspace_premium', label: '30 Yrs Legacy', color: '#92400e', bg: '#fef3c7', border: '#fde68a' },
                                    { icon: 'laptop_chromebook', label: 'Smart Curriculum', color: '#1e40af', bg: '#dbeafe', border: '#93c5fd' },
                                    { icon: 'shield', label: 'Safe Campus', color: '#7c2d12', bg: '#ffedd5', border: '#fdba74' },
                                ].map((b, i) => (
                                    <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold border"
                                        style={{ color: b.color, background: b.bg, borderColor: b.border }}>
                                        <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>{b.icon}</span>
                                        {b.label}
                                    </span>
                                ))}
                            </div>

                            {/* CTA row */}
                            <div className="flex flex-wrap gap-3 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.35s' }}>
                                <a href="/#contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-extrabold text-[14px] text-white transition-all hover:-translate-y-0.5"
                                    style={{ background: 'linear-gradient(135deg, #FF9F1C, #e07b00)', boxShadow: '0 6px 24px rgba(255,159,28,0.4)' }}>
                                    <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                                    Book a Free Visit
                                </a>
                                <a href="https://wa.me/919443378854" target="_blank"
                                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-[14px] text-white transition-all hover:-translate-y-0.5"
                                    style={{ background: 'linear-gradient(135deg, #25D366, #128C7E)', boxShadow: '0 6px 24px rgba(37,211,102,0.3)' }}>
                                    <WhatsAppIcon />
                                    WhatsApp Us
                                </a>
                            </div>

                            {/* Stat row */}
                            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-orange-100 animate-fade-in-up" style={{ animationDelay: '0.44s' }}>
                                {[
                                    { num: '30+', sub: 'Years in Education' },
                                    { num: '20K+', sub: 'Children Nurtured' },
                                    { num: '1:4', sub: 'Teacher–Child Ratio' },
                                ].map((s, i) => (
                                    <div key={i} className="text-center lg:text-left">
                                        <div className="font-black text-[#002546]"
                                            style={{ fontFamily: "'Baloo 2', cursive", fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)' }}>
                                            {s.num}
                                        </div>
                                        <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider leading-tight mt-0.5">{s.sub}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── RIGHT: Illustration column ── */}
                        <div className="relative flex items-end justify-center order-1 lg:order-2 pt-10 lg:pt-0">
                            {/* Warm rounded backdrop */}
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] h-[85%] rounded-t-[60%] pointer-events-none"
                                style={{ background: 'linear-gradient(180deg, rgba(255,226,140,0.22) 0%, rgba(255,200,80,0.32) 100%)' }} />

                            {/* Large colored arc / shape behind scene */}
                            <div className="absolute bottom-0 right-0 left-0 h-[70%] pointer-events-none overflow-hidden">
                                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full opacity-30"
                                    style={{ background: 'radial-gradient(circle, #FFD060 0%, #FF9F1C 50%, transparent 75%)' }} />
                            </div>

                            {/* Floating trust cards */}
                            <div className="absolute top-16 left-4 lg:-left-6 z-20 glass-panel rounded-2xl px-4 py-3 shadow-xl border border-white/80 flex items-center gap-3 float-1 hidden sm:flex">
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: '#d1fae5' }}>
                                    <span className="material-symbols-outlined text-[18px] text-emerald-700" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                                </div>
                                <div>
                                    <div className="text-[12px] font-black text-gray-900 leading-tight">TNED Approved</div>
                                    <div className="text-[10px] text-gray-500 font-semibold">Govt. of Tamil Nadu</div>
                                </div>
                            </div>

                            <div className="absolute top-32 right-2 lg:-right-4 z-20 glass-panel rounded-2xl px-4 py-3 shadow-xl border border-white/80 flex items-center gap-3 float-3 hidden sm:flex">
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: '#fef3c7' }}>
                                    <span className="material-symbols-outlined text-[18px] text-amber-600" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                                </div>
                                <div>
                                    <div className="text-[12px] font-black text-gray-900 leading-tight">30+ Years</div>
                                    <div className="text-[10px] text-gray-500 font-semibold">of Excellence</div>
                                </div>
                            </div>

                            <div className="absolute bottom-28 right-2 lg:-right-6 z-20 glass-panel rounded-2xl px-4 py-3 shadow-xl border border-white/80 flex items-center gap-3 float-2 hidden sm:flex">
                                <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: '#dbeafe' }}>
                                    <span className="material-symbols-outlined text-[18px] text-blue-700" style={{ fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
                                </div>
                                <div>
                                    <div className="text-[12px] font-black text-gray-900 leading-tight">Daily Updates</div>
                                    <div className="text-[10px] text-gray-500 font-semibold">Photos on WhatsApp</div>
                                </div>
                            </div>

                            {/* Main illustration */}
                            <div className="relative z-10 w-full max-w-[480px] mx-auto">
                                <HeroScene />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom wave into next section */}
                <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ height: '60px' }}>
                    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-full">
                        <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="white" />
                    </svg>
                </div>

                {/* Scroll cue */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10">
                    <div className="w-5 h-8 border-2 border-orange-300 rounded-full flex justify-center pt-1.5">
                        <div className="w-1 h-1.5 bg-orange-400 rounded-full animate-bounce" />
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-orange-400">Scroll</span>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════
                PROGRAMS QUICK STRIP
            ══════════════════════════════════════════════════════ */}
            <section className="py-10 px-6 md:px-10 bg-white border-b border-gray-100">
                <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
                    <p className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 flex-shrink-0">Programs Offered</p>
                    <div className="flex flex-wrap gap-2.5 justify-center">
                        {[
                            { label: 'Playgroup', icon: 'child_care', color: '#dc2626', bg: '#fef2f2', border: '#fca5a5' },
                            { label: 'Pre-KG', icon: 'brush', color: '#ea580c', bg: '#fff7ed', border: '#fdba74' },
                            { label: 'LKG', icon: 'menu_book', color: '#2563eb', bg: '#eff6ff', border: '#93c5fd' },
                            { label: 'UKG', icon: 'school', color: '#059669', bg: '#ecfdf5', border: '#6ee7b7' },
                            { label: 'Day Care', icon: 'home_work', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
                        ].map((p, i) => (
                            <a key={i} href="/#programs"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold border transition-all hover:scale-105 hover:shadow-md"
                                style={{ color: p.color, background: p.bg, borderColor: p.border }}>
                                <span className="material-symbols-outlined text-[13px]">{p.icon}</span>
                                {p.label}
                            </a>
                        ))}
                    </div>
                    <a href="/#contact"
                        className="flex-shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[12px] font-extrabold text-white transition-all hover:-translate-y-0.5"
                        style={{ background: 'linear-gradient(135deg, #002546, #0d4080)' }}>
                        Enquire Now
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </a>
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

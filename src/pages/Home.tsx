import { useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { SmoothImage } from '../components/SmoothImage';
import heroAnimals from '../assets/hero-animals.webp';
import tnedIcon from '../assets/tned-icon.webp';

// Below-fold sections — lazy loaded to reduce initial bundle & TBT
const Curriculum = lazy(() => import('../components/Curriculum').then(m => ({ default: m.Curriculum })));
const Stats = lazy(() => import('../components/Stats').then(m => ({ default: m.Stats })));
const Day = lazy(() => import('../components/Day').then(m => ({ default: m.Day })));
const About = lazy(() => import('./About').then(m => ({ default: m.About })));
const Programs = lazy(() => import('./Programs').then(m => ({ default: m.Programs })));
const Campus = lazy(() => import('./Campus').then(m => ({ default: m.Campus })));
const Admissions = lazy(() => import('./Admissions').then(m => ({ default: m.Admissions })));
const Gallery = lazy(() => import('../components/Gallery').then(m => ({ default: m.Gallery })));

const SectionFallback = () => <div style={{ minHeight: '200px' }} />;

const WhatsAppIcon = () => (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
);

export const Home = () => {
    const heroRef = useRef<HTMLDivElement>(null);
    const currentYear = new Date().getFullYear();
    const nextYearShort = (currentYear + 1).toString().slice(-2);

    return (
        <div className="flex-grow w-full flex flex-col">

            {/* ══════════════════════════════════════════════════════
                HERO — Premium full-viewport redesign
            ══════════════════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative overflow-hidden hero-premium"
            >
                {/* ── Multi-layer ambient background ── */}
                <div className="hero-bg-base" />
                <div className="hero-orb hero-orb-1" />
                <div className="hero-orb hero-orb-2" />
                <div className="hero-orb hero-orb-3" />
                {/* Dot-grid texture */}
                <div className="hero-dot-grid" />

                {/* ── Content wrapper ── */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] items-center min-h-[calc(100dvh-100px)] lg:min-h-[calc(100dvh-115px)] gap-8 lg:gap-0">

                        {/* ── LEFT: Copy ── */}
                        <div className="flex flex-col justify-center gap-4 py-12 lg:pt-2 lg:pb-6 lg:pr-12 text-center lg:text-left order-2 lg:order-1">

                            {/* Live badge */}
                            <div className="hero-badge-wrap animate-fade-in-up" style={{ animationDelay: '0s' }}>
                                <span className="hero-live-badge">
                                    <span className="hero-live-dot-wrap">
                                        <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400 opacity-60"></span>
                                        <span className="relative rounded-full w-2 h-2 bg-emerald-400 block"></span>
                                    </span>
                                    Admissions Open &mdash; {currentYear}&ndash;{nextYearShort}
                                </span>
                            </div>

                            {/* Headline */}
                            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                <h1 className="hero-headline">
                                    <span className="hero-headline-plain">A Place Where</span>
                                    <span className="hero-headline-accent-wrap">
                                        <span className="hero-headline-accent">Every Child</span>
                                        <svg className="hero-underline-svg" viewBox="0 0 320 12" preserveAspectRatio="none">
                                            <path d="M4,9 C70,2 150,11 220,6 C270,2 305,9 316,7"
                                                fill="none" stroke="url(#heroUnderlineGrad)" strokeWidth="3.5"
                                                strokeLinecap="round" />
                                            <defs>
                                                <linearGradient id="heroUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                                    <stop offset="0%" stopColor="#FF9F1C" />
                                                    <stop offset="100%" stopColor="#e07b00" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                    </span>
                                    <span className="hero-headline-plain">Shines Bright</span>
                                </h1>
                            </div>

                            {/* Sub-headline */}
                            <p className="hero-subtext animate-fade-in-up" style={{ animationDelay: '0.22s' }}>
                                Salem's most trusted playschool — TNED approved, Smart Kindergarten powered,
                                and backed by <strong className="hero-subtext-strong">30&nbsp;years of excellence</strong> through Sai Kids Academy, Ammapet.
                            </p>

                            {/* Trust pills */}
                            <div className="hero-trust-pills animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                                {[
                                    { icon: 'verified', label: 'TNED Approved' },
                                    { icon: 'workspace_premium', label: '30 Yrs Legacy' },
                                    { icon: 'laptop_chromebook', label: 'Smart Curriculum' },
                                    { icon: 'shield', label: 'Safe Campus' },
                                ].map((b, i) => (
                                    <span key={i} className="hero-trust-pill">
                                        {b.label === 'TNED Approved' ? (
                                            <img src={tnedIcon} className="w-3.5 h-3.5 object-contain" alt="" />
                                        ) : (
                                            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{b.icon}</span>
                                        )}
                                        {b.label}
                                    </span>
                                ))}
                            </div>

                            {/* CTA buttons */}
                            <div className="hero-cta-row animate-fade-in-up" style={{ animationDelay: '0.38s' }}>
                                <Link to="/contact" className="hero-btn-primary">
                                    <span className="material-symbols-outlined" style={{ fontSize: '19px' }}>calendar_month</span>
                                    Book a Free Visit
                                </Link>
                                <a href="https://wa.me/916383121230" target="_blank" className="hero-btn-whatsapp">
                                    <WhatsAppIcon />
                                    WhatsApp Us
                                </a>
                                <Link to="/programs" className="hero-btn-ghost">
                                    Explore Programs
                                    <span className="material-symbols-outlined" style={{ fontSize: '17px' }}>arrow_forward</span>
                                </Link>
                            </div>

                            {/* Stats row */}
                            <div className="hero-stats animate-fade-in-up" style={{ animationDelay: '0.46s' }}>
                                {[
                                    { num: '30+', sub: 'Years in Education' },
                                    { num: '20K+', sub: 'Children Nurtured' },
                                    { num: '1:4', sub: 'Teacher–Child Ratio' },
                                ].map((s, i) => (
                                    <div key={i} className="hero-stat-item">
                                        <div className="hero-stat-num">{s.num}</div>
                                        <div className="hero-stat-sub">{s.sub}</div>
                                        {i < 2 && <div className="hero-stat-divider" />}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── RIGHT: Image ── */}
                        <div className="relative flex items-center justify-center order-1 lg:order-2 pt-16 pb-4 lg:py-8">

                            {/* Decorative rings behind image */}
                            <div className="hero-ring hero-ring-outer" />
                            <div className="hero-ring hero-ring-inner" />

                            {/* Hero image — transparent PNG floats freely */}
                            <div className="hero-img-wrap animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
                                <SmoothImage
                                    src={heroAnimals}
                                    alt="Cute cartoon animals welcoming you to Beau Bunnys Playschool"
                                    className="hero-animal-img w-full h-auto"
                                    containerClassName="w-full aspect-[1200/670]"
                                    priority={true}
                                    draggable={false}
                                />
                            </div>

                            {/* Floating badge: TNED */}
                            <div className="hero-float-card hero-float-top-left float-1 hidden sm:flex">
                                <div className="hero-float-icon" style={{ background: 'transparent' }}>
                                    <img src={tnedIcon} className="w-7 h-7 object-contain" alt="TNED Logo" />
                                </div>
                                <div>
                                    <div className="hero-float-title">TNED Approved</div>
                                    <div className="hero-float-sub">Govt. of Tamil Nadu</div>
                                </div>
                            </div>

                            {/* Floating badge: Legacy */}
                            <div className="hero-float-card hero-float-top-right float-3 hidden sm:flex">
                                <div className="hero-float-icon" style={{ background: 'linear-gradient(135deg,#fef3c7,#fde68a)' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#d97706', fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                                </div>
                                <div>
                                    <div className="hero-float-title">30+ Years</div>
                                    <div className="hero-float-sub">of Excellence</div>
                                </div>
                            </div>

                            {/* Floating badge: Photos */}
                            <div className="hero-float-card hero-float-bottom-right float-2 hidden sm:flex">
                                <div className="hero-float-icon" style={{ background: 'linear-gradient(135deg,#dbeafe,#bfdbfe)' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#2563eb', fontVariationSettings: "'FILL' 1" }}>photo_camera</span>
                                </div>
                                <div>
                                    <div className="hero-float-title">Daily Updates</div>
                                    <div className="hero-float-sub">Photos on WhatsApp</div>
                                </div>
                            </div>

                            {/* Floating badge: Happy families */}
                            <div className="hero-float-card hero-float-bottom-left float-4 hidden lg:flex">
                                <div className="hero-float-icon" style={{ background: 'linear-gradient(135deg,#fce7f3,#fbcfe8)' }}>
                                    <span className="material-symbols-outlined" style={{ fontSize: '18px', color: '#db2777', fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                </div>
                                <div>
                                    <div className="hero-float-title">Happy Families</div>
                                    <div className="hero-float-sub">Trusted by 1000+</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* Elegant scroll indicator */}
                <div className="hero-scroll-cue">
                    <div className="hero-scroll-mouse">
                        <div className="hero-scroll-dot" />
                    </div>
                    <div className="hero-scroll-line" />
                    <span className="hero-scroll-label">Scroll</span>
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
                            <Link key={i} to="/programs"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[11px] font-bold border transition-all hover:scale-105 hover:shadow-md"
                                style={{ color: p.color, background: p.bg, borderColor: p.border }}>
                                <span className="material-symbols-outlined text-[13px]">{p.icon}</span>
                                {p.label}
                            </Link>
                        ))}
                    </div>
                    <Link to="/contact"
                        className="flex-shrink-0 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-[12px] font-extrabold text-white transition-all hover:-translate-y-0.5"
                        style={{ background: 'linear-gradient(135deg, #002546, #0d4080)' }}>
                        Enquire Now
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </Link>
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

            <Suspense fallback={<SectionFallback />}><Programs /></Suspense>
            <Suspense fallback={<SectionFallback />}><Curriculum /></Suspense>
            <Suspense fallback={<SectionFallback />}><Stats /></Suspense>
            <Suspense fallback={<SectionFallback />}><Day /></Suspense>
            <Suspense fallback={<SectionFallback />}><Campus /></Suspense>
            <Suspense fallback={<SectionFallback />}><Gallery /></Suspense>
            <Suspense fallback={<SectionFallback />}><About /></Suspense>
            <Suspense fallback={<SectionFallback />}><Admissions /></Suspense>
        </div>
    );
};

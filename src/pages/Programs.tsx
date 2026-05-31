import { useEffect, useRef } from 'react';

const programs = [
    {
        title: 'Playgroup',
        age: '1.5 – 2.5 yrs',
        msIcon: 'child_care',
        desc: 'Sensory play, bonding, and first social steps through rhymes and gentle activities. A nurturing, warm beginning for your littlest one.',
        color: '#dc2626',
        lightBg: '#fef2f2',
        borderColor: '#fca5a5',
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780207568/u2wi20iduko2tlyfhpa2.png',
        tag: 'Most Loved',
        features: ['Sensory Play', 'Rhymes & Music', 'Social Bonding'],
        number: '01',
    },
    {
        title: 'Pre-KG',
        age: '2.5 – 3.5 yrs',
        msIcon: 'brush',
        desc: 'Language foundations, number concepts, and creativity through stories and hands-on interactive activities with a Smart Kindergarten touch.',
        color: '#ea580c',
        lightBg: '#fff7ed',
        borderColor: '#fdba74',
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780207568/tvpsmuojtsietokgl8dd.png',
        tag: 'Creative',
        features: ['Language Skills', 'Art & Creativity', 'Storytelling'],
        number: '02',
    },
    {
        title: 'LKG',
        age: '3.5 – 4.5 yrs',
        msIcon: 'menu_book',
        desc: 'Phonics, English, Maths, and EVS through Smart Kindergarten\'s award-winning interactive digital learning programme.',
        color: '#2563eb',
        lightBg: '#eff6ff',
        borderColor: '#93c5fd',
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780207568/y68tpemnwizfojgmjezy.png',
        tag: 'Smart Learning',
        features: ['Phonics', 'Basic Maths', 'Digital Learning'],
        number: '03',
    },
    {
        title: 'UKG',
        age: '4.5 – 6 yrs',
        msIcon: 'school',
        desc: 'School readiness, reading, writing, and confident knowledge revision — preparing children fully for the next stage of their academic journey.',
        color: '#059669',
        lightBg: '#ecfdf5',
        borderColor: '#6ee7b7',
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780207568/wdkqyt27w6eh3ldzz2lo.png',
        tag: 'School Ready',
        features: ['Reading & Writing', 'EVS & Science', 'Confidence Building'],
        number: '04',
    },
    {
        title: 'Day Care',
        age: 'All Ages',
        msIcon: 'home_work',
        desc: 'Safe, supervised full-day care with structured learning activities and healthy meals — the perfect solution for working parents.',
        color: '#7c3aed',
        lightBg: '#f5f3ff',
        borderColor: '#c4b5fd',
        img: null,
        tag: 'Flexible',
        features: ['Full-Day Care', 'Supervised Meals', 'Learning Activities'],
        number: '05',
    },
];

// Small bunny icon for Day Care card
const DayCareBunny = ({ color }: { color: string }) => (
    <svg viewBox="0 0 90 110" width="90" height="110" xmlns="http://www.w3.org/2000/svg" className="bunny-float">
        <ellipse cx="28" cy="28" rx="10" ry="24" fill={color} opacity="0.7" />
        <ellipse cx="28" cy="30" rx="5.5" ry="18" fill="#ffc8d8" />
        <ellipse cx="62" cy="28" rx="10" ry="24" fill={color} opacity="0.7" />
        <ellipse cx="62" cy="30" rx="5.5" ry="18" fill="#ffc8d8" />
        <ellipse cx="45" cy="58" rx="29" ry="27" fill={color} />
        <circle cx="36" cy="51" r="4.5" fill="#1e293b" />
        <circle cx="54" cy="51" r="4.5" fill="#1e293b" />
        <circle cx="37.5" cy="49.5" r="2" fill="white" />
        <circle cx="55.5" cy="49.5" r="2" fill="white" />
        <ellipse cx="45" cy="62" rx="3.5" ry="2.5" fill="#ff8fab" />
        <path d="M 37 69 Q 45 77 53 69" fill="none" stroke="#ff8fab" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="45" cy="93" rx="25" ry="18" fill={color} opacity="0.8" />
    </svg>
);

const journeySteps = [
    { num: 1, label: 'Discover', desc: 'Explore with wonder', icon: 'search', color: '#dc2626' },
    { num: 2, label: 'Explore', desc: 'Curious learning', icon: 'explore', color: '#ea580c' },
    { num: 3, label: 'Create', desc: 'Express & imagine', icon: 'palette', color: '#7c3aed' },
    { num: 4, label: 'Learn', desc: 'Build knowledge', icon: 'menu_book', color: '#2563eb' },
    { num: 5, label: 'Grow', desc: 'Ready for the world', icon: 'trending_up', color: '#059669' },
];

export const Programs = () => {
    const mascotRef = useRef<HTMLDivElement>(null);
    const pathRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!mascotRef.current || !pathRef.current) return;
            const rect = pathRef.current.getBoundingClientRect();
            const winH = window.innerHeight;
            if (rect.top < winH && rect.bottom > 0) {
                let pct = (winH - rect.top) / (winH + rect.height);
                pct = Math.max(0, Math.min(1, pct));
                mascotRef.current.style.left = `${4 + pct * 90}%`;
                mascotRef.current.style.top = `${44 + Math.sin(pct * Math.PI * 3) * 22}%`;
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div id="programs" className="w-full">

            {/* ═══════════════ PROGRAMS CARDS ═══════════════ */}
            <section className="py-24 px-6 md:px-10 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #fafbff 0%, #fff8f5 100%)' }}>

                {/* Ambient blobs */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle,rgba(255,159,28,.07) 0%,transparent 70%)', transform: 'translate(140px,-80px)' }} />
                <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle,rgba(37,99,235,.05) 0%,transparent 70%)', transform: 'translate(-80px,80px)' }} />

                <div className="max-w-7xl mx-auto relative z-10">

                    {/* ── Section header ── */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-orange-50 text-orange-600 border border-orange-100 mb-5">
                                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_stories</span>
                                Programs & Classes
                            </div>
                            <h2 className="font-black text-4xl md:text-[48px] leading-tight text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                Discover Our{' '}
                                <span className="gradient-text-orange">Programs</span>
                            </h2>
                            <p className="text-gray-400 mt-3 text-[15px] max-w-md leading-relaxed">
                                Tailored journeys nurturing curiosity, creativity, and foundational skills at every age.
                            </p>
                        </div>
                        <a href="/#contact"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white flex-shrink-0 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#FF9F1C,#ea580c)', boxShadow: '0 4px 20px rgba(255,159,28,0.3)' }}>
                            <span className="material-symbols-outlined text-[17px]">calendar_month</span>
                            Enquire Now
                        </a>
                    </div>

                    {/* ── Cards grid — first 4 in a 2×2 ── */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-7">
                        {programs.slice(0, 4).map((p, i) => (
                            <div key={i} className="reveal group relative bg-white rounded-3xl border overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                style={{ borderColor: '#f1f5f9', animationDelay: `${i * 0.1}s` }}>

                                {/* Coloured top strip */}
                                <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}88)` }} />

                                <div className="flex flex-col sm:flex-row gap-0">
                                    {/* Image panel */}
                                    <div className="sm:w-44 md:w-52 flex-shrink-0 relative overflow-hidden"
                                        style={{ minHeight: '180px', background: p.lightBg }}>
                                        {p.img ? (
                                            <img src={p.img} alt={p.title}
                                                className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <DayCareBunny color={p.color} />
                                            </div>
                                        )}
                                        {/* Overlay gradient - mobile */}
                                        <div className="absolute inset-0 sm:hidden"
                                            style={{ background: `linear-gradient(to top, ${p.lightBg}ee, transparent 50%)` }} />
                                        {/* Overlay gradient - desktop (smooth transition into white card) */}
                                        <div className="hidden sm:block absolute top-0 bottom-0 right-0 w-24 pointer-events-none"
                                            style={{ background: 'linear-gradient(to right, transparent, #ffffff)' }} />
                                    </div>

                                    {/* Text panel */}
                                    <div className="flex-1 p-6 flex flex-col justify-between gap-4">
                                        <div>
                                            {/* Header row */}
                                            <div className="flex items-start justify-between mb-3">
                                                <div className="flex items-center gap-2.5">
                                                    {/* Number */}
                                                    <span className="font-black text-[13px] tabular-nums"
                                                        style={{ color: `${p.color}60` }}>{p.number}</span>
                                                    {/* Icon */}
                                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                                        style={{ background: p.lightBg }}>
                                                        <span className="material-symbols-outlined text-[20px]"
                                                            style={{ color: p.color, fontVariationSettings: "'FILL' 1" }}>{p.msIcon}</span>
                                                    </div>
                                                </div>
                                                {/* Tag + age */}
                                                <div className="flex flex-col items-end gap-1">
                                                    <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full text-white"
                                                        style={{ background: p.color }}>{p.tag}</span>
                                                    <span className="text-[10px] font-bold text-gray-400">{p.age}</span>
                                                </div>
                                            </div>

                                            <h3 className="font-black text-[20px] text-[#0f1a2e] mb-1.5" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                                {p.title}
                                            </h3>
                                            <p className="text-gray-400 text-[13px] leading-relaxed">{p.desc}</p>
                                        </div>

                                        {/* Features row */}
                                        <div className="flex flex-wrap gap-2">
                                            {p.features.map((f, j) => (
                                                <span key={j} className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                                                    style={{ background: p.lightBg, color: p.color }}>
                                                    <span className="material-symbols-outlined text-[11px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                                                    {f}
                                                </span>
                                            ))}
                                        </div>

                                        {/* CTA link */}
                                        <a href="/#contact" className="inline-flex items-center gap-1.5 text-[12px] font-black transition-all group-hover:gap-3"
                                            style={{ color: p.color }}>
                                            <span className="material-symbols-outlined text-[14px]">info</span>
                                            Learn More
                                            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* ── Day Care — wide full-width card ── */}
                    {(() => {
                        const p = programs[4];
                        return (
                            <div className="reveal group relative bg-white rounded-3xl border overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                                style={{ borderColor: '#f1f5f9' }}>
                                <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}88)` }} />

                                <div className="flex flex-col md:flex-row items-stretch">
                                    {/* Left info */}
                                    <div className="flex-1 p-8 md:p-10 flex flex-col justify-between gap-6">
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="flex items-center gap-3">
                                                    <span className="font-black text-[13px] tabular-nums" style={{ color: `${p.color}60` }}>{p.number}</span>
                                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: p.lightBg }}>
                                                        <span className="material-symbols-outlined text-[22px]"
                                                            style={{ color: p.color, fontVariationSettings: "'FILL' 1" }}>{p.msIcon}</span>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-black text-[22px] text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>{p.title}</h3>
                                                        <span className="text-[11px] font-bold text-gray-400">{p.age}</span>
                                                    </div>
                                                </div>
                                                <span className="text-[10px] font-black px-3 py-1 rounded-full text-white"
                                                    style={{ background: p.color }}>{p.tag}</span>
                                            </div>
                                            <p className="text-gray-400 text-[14px] leading-relaxed max-w-lg">{p.desc}</p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {p.features.map((f, j) => (
                                                <span key={j} className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-lg"
                                                    style={{ background: p.lightBg, color: p.color }}>
                                                    <span className="material-symbols-outlined text-[11px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                                                    {f}
                                                </span>
                                            ))}
                                        </div>

                                        <a href="/#contact"
                                            className="inline-flex items-center gap-2 w-fit px-5 py-3 rounded-xl font-bold text-sm text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
                                            style={{ background: p.color }}>
                                            Enquire about Day Care
                                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                                        </a>
                                    </div>

                                    {/* Right — illustration */}
                                    <div className="md:w-64 flex-shrink-0 flex items-center justify-center p-10"
                                        style={{ background: p.lightBg }}>
                                        <div className="flex flex-col items-center gap-3">
                                            <DayCareBunny color={p.color} />
                                            <p className="text-[11px] font-bold text-center" style={{ color: p.color }}>
                                                Safe Care All Day
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })()}
                </div>
            </section>

            {/* ═══════════════ LEARNING JOURNEY ═══════════════ */}
            <section className="py-24 px-6 md:px-10 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #f8faff 0%, #fdf8ff 100%)' }}>
                <div className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle,#002546 1px,transparent 1px)', backgroundSize: '36px 36px', opacity: 0.02 }} />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-purple-50 text-purple-600 border border-purple-100 mb-5">
                            <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>timeline</span>
                            The Learning Journey
                        </div>
                        <h2 className="font-black text-4xl md:text-[48px] leading-tight text-[#0f1a2e] mb-3" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            Every Step is an{' '}
                            <span className="gradient-text-purple">Adventure</span>
                        </h2>
                        <p className="text-gray-400 max-w-md mx-auto text-[15px]">From first day to school readiness — a guided, joyful journey.</p>
                    </div>

                    {/* Desktop path */}
                    <div className="path-container hidden md:block" ref={pathRef} style={{ height: '420px' }}>
                        <svg className="absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-visible" style={{ height: '220px' }} viewBox="0 0 1000 200">
                            <defs>
                                <linearGradient id="jGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#dc2626" />
                                    <stop offset="25%" stopColor="#ea580c" />
                                    <stop offset="50%" stopColor="#7c3aed" />
                                    <stop offset="75%" stopColor="#2563eb" />
                                    <stop offset="100%" stopColor="#059669" />
                                </linearGradient>
                            </defs>
                            <path d="M 0,100 C 200,200 300,0 500,100 C 700,200 800,0 1000,100"
                                fill="none" stroke="#e2e8f0" strokeWidth="10" strokeLinecap="round" />
                            <path d="M 0,100 C 200,200 300,0 500,100 C 700,200 800,0 1000,100"
                                fill="none" stroke="url(#jGrad)" strokeWidth="4" strokeDasharray="14,8" strokeLinecap="round" />
                        </svg>

                        {/* Mascot */}
                        <div ref={mascotRef} className="mascot-walker" style={{ top: '50%', left: '4%' }}>
                            <div className="relative">
                                <div className="w-16 h-16 rounded-2xl shadow-xl flex items-center justify-center border-[3px] border-white bunny-bounce"
                                    style={{ background: 'linear-gradient(135deg,#FF9F1C,#ea580c)' }}>
                                    <span className="material-symbols-outlined text-white text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>cruelty_free</span>
                                </div>
                                <div className="absolute inset-0 rounded-2xl animate-pulse-ring" />
                            </div>
                        </div>

                        {/* Milestone nodes */}
                        {journeySteps.map((m, i) => {
                            const positions = [
                                { x: '10%', y: 'calc(50% + 80px)' },
                                { x: '30%', y: 'calc(50% - 100px)' },
                                { x: '50%', y: 'calc(50% + 80px)' },
                                { x: '70%', y: 'calc(50% - 100px)' },
                                { x: '88%', y: 'calc(50% + 30px)' },
                            ];
                            return (
                                <div key={i} className="absolute flex flex-col items-center text-center reveal"
                                    style={{ left: positions[i].x, top: positions[i].y, animationDelay: `${i * 0.1}s` }}>
                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg mb-3 border-[3px] border-white"
                                        style={{ background: m.color, boxShadow: `0 8px 24px ${m.color}35` }}>
                                        <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{m.icon}</span>
                                    </div>
                                    <span className="font-black text-sm text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>{m.label}</span>
                                    <span className="text-[10px] text-gray-400 font-medium mt-0.5">{m.desc}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Mobile steps */}
                    <div className="md:hidden space-y-3">
                        {journeySteps.map((step, i) => (
                            <div key={i} className="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100 shadow-sm reveal"
                                style={{ animationDelay: `${i * 0.08}s` }}>
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0"
                                    style={{ background: step.color }}>
                                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>{step.icon}</span>
                                </div>
                                <div>
                                    <span className="font-black text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>{step.label}</span>
                                    <p className="text-xs text-gray-400">{step.desc}</p>
                                </div>
                                <span className="ml-auto text-xs font-black text-gray-300">0{step.num}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

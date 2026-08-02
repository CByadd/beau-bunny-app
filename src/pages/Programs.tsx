import { useEffect, useRef } from 'react';
import { SmoothImage } from '../components/SmoothImage';
import { useSEO } from '../hooks/useSEO';

const programs = [
    {
        title: 'Playgroup',
        age: '1.5 – 2.5 yrs',
        msIcon: 'child_care',
        desc: 'Sensory play, bonding, and first social steps through rhymes and gentle activities. A nurturing, warm beginning for your littlest one.',
        color: '#dc2626',
        lightBg: '#fef2f2',
        borderColor: '#fca5a5',
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780558519/Bea%20Bunny/hfh7ccbdcjeqd9qssnb9.png',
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
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780558517/Bea%20Bunny/zxtngbnvdxwdh307fqdy.png',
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
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780558518/Bea%20Bunny/sttcfqmdx1sxdzo50qmb.png',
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
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780558517/Bea%20Bunny/ydhrw45dkqemg2qoznut.png',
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
        img: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780558517/Bea%20Bunny/k2qmsgsshnbxneffuq5s.png',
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
    useSEO(
        'Early Childhood Programs | Beau Bunnys Play School Salem',
        'Explore Playgroup, Pre-KG, LKG, UKG and Day Care programs at Beau Bunnys Play School, Salem. TNED approved early childhood education for ages 1.5–5.5 years.'
    );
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
                        <a href="/contact"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white flex-shrink-0 transition-all hover:-translate-y-0.5 hover:shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#FF9F1C,#ea580c)', boxShadow: '0 4px 20px rgba(255,159,28,0.3)' }}>
                            <span className="material-symbols-outlined text-[17px]">calendar_month</span>
                            Enquire Now
                        </a>
                    </div>

                    {/* ── Cards flex container — centers last row ── */}
                    <div className="flex flex-wrap justify-center gap-8">
                        {programs.map((p, i) => (
                            <div key={i} className="reveal group relative bg-white rounded-[2rem] border overflow-hidden transition-all duration-300 hover:shadow-[0_24px_50px_rgba(0,37,70,0.08)] hover:-translate-y-1.5 flex flex-col w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[370px]"
                                style={{ borderColor: '#f1f5f9', animationDelay: `${i * 0.1}s`, transform: 'translateZ(0)' }}>

                                {/* Image header */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[2rem]" style={{ background: p.lightBg, transform: 'translateZ(0)' }}>
                                    {p.img ? (
                                        <SmoothImage src={p.img} alt={p.title}
                                            className="w-full h-[calc(100%+2px)] -mt-[1px] object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
                                            containerClassName="w-full h-full"
                                            style={{ transform: 'translateZ(0)' }} />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <DayCareBunny color={p.color} />
                                        </div>
                                    )}

                                    {/* Number Badge */}
                                    <span className="absolute top-4 left-4 font-black text-xs px-2.5 py-1 rounded-lg backdrop-blur-md bg-white/70 shadow-sm border border-white/20"
                                        style={{ color: p.color }}>{p.number}</span>

                                    {/* Tag Badge */}
                                    <span className="absolute top-4 right-4 text-[10px] font-black px-2.5 py-1 rounded-full text-white shadow-sm"
                                        style={{ background: p.color }}>{p.tag}</span>
                                </div>

                                {/* Content Body */}
                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div>
                                        {/* Title and Icon row */}
                                        <div className="flex items-center gap-3 mb-2.5">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-inner"
                                                style={{ background: p.lightBg }}>
                                                <span className="material-symbols-outlined text-[20px]"
                                                    style={{ color: p.color, fontVariationSettings: "'FILL' 1" }}>{p.msIcon}</span>
                                            </div>
                                            <div>
                                                <h3 className="font-black text-[22px] text-[#0f1a2e] leading-none" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                                    {p.title}
                                                </h3>
                                                <span className="text-[10px] font-bold text-gray-400 mt-1 block">{p.age}</span>
                                            </div>
                                        </div>

                                        <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                                    </div>

                                    {/* Bottom content pushed to bottom of card */}
                                    <div className="mt-6 flex flex-col gap-5">
                                        {/* Features list */}
                                        <div className="space-y-2.5 pt-1">
                                            {p.features.map((f, j) => (
                                                <div key={j} className="flex items-center gap-2.5 text-[13px] font-semibold text-[#334155]">
                                                    <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                                                        style={{ background: p.lightBg, color: p.color }}>
                                                        <span className="material-symbols-outlined text-[12px] font-bold" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                                                    </span>
                                                    <span>{f}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* CTA Button */}
                                        <a href="/contact" className="w-full py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 border"
                                            style={{ 
                                                background: p.lightBg, 
                                                color: p.color,
                                                borderColor: `${p.color}15`
                                            }}
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.background = p.color;
                                                e.currentTarget.style.color = '#fff';
                                                e.currentTarget.style.borderColor = p.color;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.background = p.lightBg;
                                                e.currentTarget.style.color = p.color;
                                                e.currentTarget.style.borderColor = `${p.color}15`;
                                            }}>
                                            <span>Learn More & Enquire</span>
                                            <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ LEARNING JOURNEY ═══════════════ */}
            <section className="min-h-screen flex flex-col justify-center py-20 px-6 md:px-10 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #f8faff 0%, #fdf8ff 100%)' }}>
                <div className="absolute inset-0 pointer-events-none"
                    style={{ backgroundImage: 'radial-gradient(circle,#002546 1px,transparent 1px)', backgroundSize: '36px 36px', opacity: 0.02 }} />

                <div className="max-w-6xl mx-auto relative z-10 w-full">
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
                    <div className="path-container hidden md:block relative" ref={pathRef} style={{ height: '420px' }}>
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
                                { x: '30%', y: 'calc(50% - 150px)' }, // Adjusted up slightly for more elegance/space
                                { x: '50%', y: 'calc(50% + 80px)' },
                                { x: '70%', y: 'calc(50% - 150px)' }, // Adjusted up slightly
                                { x: '88%', y: 'calc(50% + 30px)' },
                            ];
                            const isTop = i % 2 === 1;
                            return (
                                <div key={i} className="absolute flex flex-col items-center text-center reveal"
                                    style={{ left: positions[i].x, top: positions[i].y, animationDelay: `${i * 0.1}s`, transform: 'translate(-50%, -50%)' }}>
                                    
                                    {/* Top nodes show text above icon */}
                                    {isTop && (
                                        <div className="mb-4 flex flex-col items-center">
                                            <span className="font-black text-sm text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>{m.label}</span>
                                            <span className="text-[10px] text-gray-400 font-medium mt-0.5 max-w-[120px]">{m.desc}</span>
                                        </div>
                                    )}

                                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg border-[3px] border-white"
                                        style={{ background: m.color, boxShadow: `0 8px 24px ${m.color}35` }}>
                                        <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>{m.icon}</span>
                                    </div>

                                    {/* Bottom nodes show text below icon */}
                                    {!isTop && (
                                        <div className="mt-4 flex flex-col items-center">
                                            <span className="font-black text-sm text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>{m.label}</span>
                                            <span className="text-[10px] text-gray-400 font-medium mt-0.5 max-w-[120px]">{m.desc}</span>
                                        </div>
                                    )}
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

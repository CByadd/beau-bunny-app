import { useEffect, useRef } from 'react';
import tnedIcon from '../assets/tned-icon.webp';

const stats = [
    { value: '30+', label: 'Years in Education', icon: 'workspace_premium', color: '#F4D03F', glow: 'rgba(244, 208, 63, 0.3)' },
    { value: '20K+', label: 'Children Nurtured', icon: 'group', color: '#FF9F1C', glow: 'rgba(255, 159, 28, 0.3)' },
    { value: 'TNED', label: 'Govt. Approved', icon: 'verified', color: '#00E5FF', glow: 'rgba(0, 229, 255, 0.3)' },
    { value: 'Smart', label: 'Curriculum Powered', icon: 'auto_awesome', color: '#FF5C5C', glow: 'rgba(255, 92, 92, 0.3)' },
];

// Pre-computed once at module load — avoids Math.random() on every render
const STARS = Array.from({ length: 30 }, () => ({
    width: Math.random() * 3 + 1,
    top: Math.random() * 100,
    left: Math.random() * 100,
    opacity: Math.random() * 0.6 + 0.2,
    duration: 2 + Math.random() * 3,
    delay: Math.random() * 3,
}));

export const Stats = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.querySelectorAll('.stat-number').forEach((el, i) => {
                            setTimeout(() => {
                                el.classList.add('animate-bounce-in');
                            }, i * 150);
                        });
                    }
                });
            },
            { threshold: 0.3 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-5 md:px-8 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #001a3a 0%, #002546 40%, #0d1f3c 70%, #1a0533 100%)' }}>
            {/* Stars background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {STARS.map((star, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-white"
                        style={{
                            width: star.width + 'px',
                            height: star.width + 'px',
                            top: star.top + '%',
                            left: star.left + '%',
                            opacity: star.opacity,
                            animation: `sparkle-anim ${star.duration}s ease-in-out infinite`,
                            animationDelay: star.delay + 's',
                        }}
                    />
                ))}
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    {/* Bunny on moon */}
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full flex items-center justify-center shadow-2xl"
                                style={{ background: 'linear-gradient(135deg, #F4D03F, #FF9F1C)' }}>
                                <span className="material-symbols-outlined text-white text-[48px]"
                                    style={{ fontVariationSettings: "'FILL' 1" }}>cruelty_free</span>
                            </div>
                            <div className="absolute -top-2 -right-2 text-2xl animate-bounce">✨</div>
                            <div className="absolute -bottom-2 -left-2 text-xl float-2">🌟</div>
                        </div>
                    </div>

                    <h2 className="font-black text-3xl md:text-4xl text-white mb-4" style={{ fontFamily: "'Baloo 2', cursive" }}>
                        30 Years of Nurturing{' '}
                        <span style={{ color: '#F4D03F' }}>Little Minds</span>
                    </h2>
                    <p className="text-blue-200 max-w-2xl mx-auto leading-relaxed">
                        Beau Bunnys is brought to you by the team behind{' '}
                        <span className="font-black text-white">Sai Kids Academy, Ammapet</span>{' '}
                        — one of Salem's most trusted educational institutions for over three decades.
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((s, i) => (
                        <div key={i} className="text-center group reveal" style={{ animationDelay: `${i * 0.15}s` }}>
                            <div className="relative inline-block">
                                {/* Glow ring */}
                                <div className="w-28 h-28 rounded-full mx-auto mb-4 flex flex-col items-center justify-center relative border-2 border-white/10 transition-all duration-300 group-hover:scale-110"
                                    style={{
                                        background: `radial-gradient(circle, ${s.glow} 0%, rgba(255,255,255,0.05) 70%)`,
                                        boxShadow: `0 0 40px ${s.glow}`
                                    }}>
                                    {s.label === 'Govt. Approved' ? (
                                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center p-1 mb-1 shadow-sm">
                                            <img src={tnedIcon} className="w-full h-full object-contain" alt="TNED Approved Logo" />
                                        </div>
                                    ) : (
                                        <span className="material-symbols-outlined text-[28px] mb-1" style={{ color: s.color, fontVariationSettings: "'FILL' 1" }}>
                                            {s.icon}
                                        </span>
                                    )}
                                    <div className="stat-number font-black text-xl leading-none" style={{ color: s.color, fontFamily: "'Baloo 2', cursive" }}>
                                        {s.value}
                                    </div>
                                </div>
                            </div>
                            <p className="text-[11px] uppercase tracking-widest text-blue-200 font-bold">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Trust bar */}
                <div className="mt-16 p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col md:flex-row items-center gap-6 justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
                            <span className="material-symbols-outlined text-orange-400 text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
                        </div>
                        <div>
                            <div className="font-black text-white text-lg" style={{ fontFamily: "'Baloo 2', cursive" }}>Sai Kids Academy, Ammapet</div>
                            <div className="text-blue-300 text-sm">The legacy continues at Beau Bunnys Play School</div>
                        </div>
                    </div>
                    <div className="flex gap-4 flex-wrap justify-center">
                        {[
                            { icon: 'shield', label: 'TNED Licensed' },
                            { icon: 'history_edu', label: 'MA, M.Ed, M.Phil' },
                            { icon: 'workspace_premium', label: 'PAMA USA Award' },
                            { icon: 'draw', label: "Salem's 1st Handwriting Centre" },
                        ].map((t, i) => (
                            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 border border-white/10">
                                {t.label === 'TNED Licensed' ? (
                                    <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center p-0.5 shadow-sm">
                                        <img src={tnedIcon} className="w-full h-full object-contain" alt="TNED Licensed Logo" />
                                    </div>
                                ) : (
                                    <span className="material-symbols-outlined text-blue-300 text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{t.icon}</span>
                                )}
                                <span className="text-xs font-bold text-blue-100">{t.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

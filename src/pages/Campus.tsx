import tnedIcon from '../assets/tned-icon.webp';
import { useSEO } from '../hooks/useSEO';

const features = [
    {
        title: 'TNED Government Approved',
        desc: 'Official Government of Tamil Nadu recognized school, fully licensed to run from Playgroup through UKG.',
        msIcon: 'verified',
        color: '#059669',
        lightBg: '#ecfdf5',
        accentBg: '#d1fae5',
        tag: 'Official',
        stat: null,
    },
    {
        title: 'Smart Kindergarten Curriculum',
        desc: 'Award-winning Learnware Smart Kindergarten — India\'s most loved curriculum with interactive digital tools.',
        msIcon: 'laptop_chromebook',
        color: '#2563eb',
        lightBg: '#eff6ff',
        accentBg: '#dbeafe',
        tag: 'Award-Winning',
        stat: null,
    },
    {
        title: 'Safe & Secure Campus',
        desc: 'CCTV-monitored entry, background-verified staff, and strict safety protocols at all times.',
        msIcon: 'shield',
        color: '#ea580c',
        lightBg: '#fff7ed',
        accentBg: '#fed7aa',
        tag: 'Protected',
        stat: null,
    },
    {
        title: 'Daily Parent Updates',
        desc: 'Photos, videos, and activity updates shared with parents each day directly via WhatsApp.',
        msIcon: 'photo_camera',
        color: '#7c3aed',
        lightBg: '#f5f3ff',
        accentBg: '#ede9fe',
        tag: 'Connected',
        stat: null,
    },
    {
        title: '30 Years of Experience',
        desc: 'The Sai Kids Academy family has shaped over 20,000+ young minds in Salem across three decades.',
        msIcon: 'workspace_premium',
        color: '#dc2626',
        lightBg: '#fef2f2',
        accentBg: '#fecaca',
        tag: 'Trusted',
        stat: '20,000+',
    },
    {
        title: 'Play-Based Learning',
        desc: 'Curriculum seamlessly blends joyful hands-on play with structured academic development.',
        msIcon: 'toys',
        color: '#0891b2',
        lightBg: '#ecfeff',
        accentBg: '#cffafe',
        tag: 'Innovative',
        stat: null,
    },
];

const whyNumbers = [
    { value: '30+', label: 'Years in Education', icon: 'history_edu' },
    { value: '20K+', label: 'Children Nurtured', icon: 'group' },
    { value: '100%', label: 'TNED Approved', icon: 'verified' },
    { value: '5★', label: 'Parent Satisfaction', icon: 'star' },
];

export const Campus = () => {
    useSEO(
        'Our Campus & Facilities | Beau Bunnys Play School Salem',
        'Explore the safe, vibrant campus at Beau Bunnys Play School in Indira Nagar, Salem. Smart Kindergarten classrooms, CCTV security, organic play areas, and 1:4 teacher ratio.'
    );
    return (
        <div id="campus" className="w-full">
            <section className="py-24 px-5 md:px-10 bg-white relative overflow-hidden">
                {/* Subtle gradient blobs */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(5,150,105,0.06) 0%, transparent 65%)', transform: 'translate(200px, -150px)' }} />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.05) 0%, transparent 65%)', transform: 'translate(-100px, 100px)' }} />

                <div className="max-w-7xl mx-auto relative z-10">

                    {/* Section header */}
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-100 mb-5">
                                <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
                                Why Choose Us
                            </div>
                            <h2 className="font-black text-4xl md:text-[48px] leading-tight text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                The Beau Bunnys{' '}
                                <span className="gradient-text-orange">Difference</span>
                            </h2>
                            <p className="text-gray-400 mt-3 text-[16px] max-w-lg leading-relaxed">
                                More than a school — a second home where every child's potential is celebrated daily.
                            </p>
                        </div>
                        {/* Mini stats */}
                        <div className="grid grid-cols-2 gap-3 flex-shrink-0">
                            {whyNumbers.map((n, i) => (
                                <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                                    {n.label === 'TNED Approved' ? (
                                        <img src={tnedIcon} className="w-5 h-5 object-contain" alt="" />
                                    ) : (
                                        <span className="material-symbols-outlined text-[20px] text-orange-500" style={{ fontVariationSettings: "'FILL' 1" }}>{n.icon}</span>
                                    )}
                                    <div>
                                        <div className="font-black text-[15px] text-[#0f1a2e]">{n.value}</div>
                                        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{n.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Feature bento grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((item, i) => (
                            <div key={i} className="reveal group relative rounded-2xl border border-gray-100 bg-white p-7 hover:border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
                                style={{ animationDelay: `${i * 0.08}s` }}>

                                {/* Hover background fill */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                                    style={{ background: `linear-gradient(135deg, ${item.lightBg}, white)` }} />

                                <div className="relative z-10">
                                    {/* Top row */}
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                            style={{ background: item.lightBg }}>
                                            {item.title === 'TNED Government Approved' ? (
                                                <img src={tnedIcon} className="w-8 h-8 object-contain" alt="" />
                                            ) : (
                                                <span className="material-symbols-outlined text-[26px]"
                                                    style={{ color: item.color, fontVariationSettings: "'FILL' 1" }}>
                                                    {item.msIcon}
                                                </span>
                                            )}
                                        </div>
                                        <span className="text-[10px] font-black px-2.5 py-1 rounded-full text-white"
                                            style={{ background: item.color }}>
                                            {item.tag}
                                        </span>
                                    </div>

                                    {/* Big stat (if any) */}
                                    {item.stat && (
                                        <div className="font-black text-3xl mb-2" style={{ color: item.color, fontFamily: "'Baloo 2', cursive" }}>
                                            {item.stat}
                                        </div>
                                    )}

                                    <h3 className="font-black text-[17px] text-[#0f1a2e] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                        {item.title}
                                    </h3>
                                    <p className="text-gray-400 text-[13px] leading-relaxed">{item.desc}</p>

                                    {/* Bottom accent line */}
                                    <div className="mt-5 w-8 h-1 rounded-full transition-all duration-300 group-hover:w-16"
                                        style={{ background: item.color }} />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA banner */}
                    <div className="mt-12 rounded-2xl overflow-hidden relative"
                        style={{ background: 'linear-gradient(135deg, #0f1a2e 0%, #002546 50%, #0d3060 100%)' }}>
                        {/* Dot texture */}
                        <div className="absolute inset-0 pointer-events-none"
                            style={{
                                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)',
                                backgroundSize: '28px 28px',
                            }} />
                        {/* Glow */}
                        <div className="absolute right-0 top-0 w-64 h-64 rounded-full pointer-events-none"
                            style={{ background: 'radial-gradient(circle, rgba(255,159,28,0.12) 0%, transparent 70%)' }} />

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-8 py-10 md:px-12">
                            <div className="flex items-center gap-5 text-center md:text-left">
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: 'rgba(255,159,28,0.15)', border: '1px solid rgba(255,159,28,0.3)' }}>
                                    <span className="material-symbols-outlined text-[28px] text-orange-400" style={{ fontVariationSettings: "'FILL' 1" }}>
                                        cruelty_free
                                    </span>
                                </div>
                                <div>
                                    <h3 className="font-black text-2xl text-white mb-1" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                        Ready to Join Our Bunny Family?
                                    </h3>
                                    <p className="text-blue-200 text-sm">Visit us — we'd love to meet your little one and show you the school.</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
                                <a href="/#contact" className="btn-primary">
                                    <span className="material-symbols-outlined text-[17px]">calendar_month</span>
                                    Book a Visit
                                </a>
                                <a href="tel:+919443378854"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
                                    <span className="material-symbols-outlined text-[17px]">call</span>
                                    94433 78854
                                </a>
                                <a href="tel:+916383121230"
                                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/10 transition-all">
                                    <span className="material-symbols-outlined text-[17px]">call</span>
                                    63831 21230
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

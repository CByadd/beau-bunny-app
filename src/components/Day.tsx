const schedule = [
    { time: '9:30 AM', title: 'Morning Welcome & Prayer', desc: 'Children settle in, prayer time, light warm-up exercises to start the day with joy', icon: '☀️', color: '#f59e0b', bunnyPose: 'waving' },
    { time: '10:00 AM', title: 'Circle Time & Story Session', desc: 'Songs, rhymes, Smart Kindergarten lessons and engaging group activities', icon: '🎵', color: '#3b82f6', bunnyPose: 'reading' },
    { time: '10:30 AM', title: 'Snack Time', desc: 'Healthy snack break with hygiene and table manners practice — teaching life skills', icon: '🍎', color: '#ef4444', bunnyPose: 'eating' },
    { time: '11:00 AM', title: 'Art & Craft Activities', desc: 'Hands-on themed creative projects by age group — fostering imagination', icon: '🎨', color: '#9333ea', bunnyPose: 'painting' },
    { time: '12:30 PM', title: 'Lunch Time', desc: 'Supervised lunch — day care children continue their fun-filled afternoon', icon: '🍱', color: '#10b981', bunnyPose: 'eating' },
    { time: '1:00 PM', title: 'Outdoor Play & Wrap-up', desc: 'Motor skills, games, review of the day — with happy dismissal by 2:30 PM', icon: '🌳', color: '#ec4899', bunnyPose: 'jumping' },
];

const BunnyDayPose = ({ color, pose }: { color: string; pose: string }) => {
    const anim = pose === 'jumping' ? 'bunny-jumping' : pose === 'waving' ? 'bunny-wiggle' : 'bunny-bounce';
    return (
        <svg viewBox="0 0 50 65" width="50" height="65" xmlns="http://www.w3.org/2000/svg" className={anim}>
            <ellipse cx="16" cy="17" rx="6" ry="15" fill={color} opacity="0.85" />
            <ellipse cx="16" cy="18" rx="3.5" ry="11" fill="#ffb3c6" />
            <ellipse cx="34" cy="17" rx="6" ry="15" fill={color} opacity="0.85" />
            <ellipse cx="34" cy="18" rx="3.5" ry="11" fill="#ffb3c6" />
            <ellipse cx="25" cy="37" rx="17" ry="16" fill={color} />
            <circle cx="20" cy="32" r="3" fill="#1a1c1f" />
            <circle cx="30" cy="32" r="3" fill="#1a1c1f" />
            <circle cx="21" cy="31" r="1.5" fill="white" />
            <circle cx="31" cy="31" r="1.5" fill="white" />
            <ellipse cx="25" cy="40" rx="2.5" ry="2" fill="#ff8fab" />
            <path d="M 19 45 Q 25 51 31 45" fill="none" stroke="#ff8fab" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="16" cy="42" rx="4" ry="3" fill="#ffb3c6" opacity="0.35" />
            <ellipse cx="34" cy="42" rx="4" ry="3" fill="#ffb3c6" opacity="0.35" />
            <ellipse cx="25" cy="57" rx="16" ry="12" fill={color} opacity="0.8" />
        </svg>
    );
};

export const Day = () => {
    return (
        <section className="py-24 px-5 md:px-8 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #fffaf5 0%, #fdf8ff 100%)' }}>
            <div className="blob-bg blob-orange float-1" style={{ width: 300, height: 300, top: '-50px', right: '-30px' }} />
            <div className="blob-bg blob-pink float-3" style={{ width: 250, height: 250, bottom: '-40px', left: '10%' }} />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <div className="section-label section-label-orange mx-auto w-fit">
                        🕐 A Typical Day
                    </div>
                    <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-3" style={{ fontFamily: "'Baloo 2', cursive" }}>
                        A Day at{' '}
                        <span className="gradient-text-orange">Beau Bunnys</span>
                    </h2>
                    <p className="text-gray-500 font-bold">
                        Mon – Fri &nbsp;|&nbsp; 9:30 AM – 2:00 PM
                    </p>
                </div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5"
                        style={{ background: 'linear-gradient(to bottom, #FF9F1C, #9333ea, #3b82f6, #10b981, #ec4899, transparent)' }} />

                    <div className="space-y-8">
                        {schedule.map((step, i) => (
                            <div key={i} className={`relative flex items-start gap-6 reveal ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse md:text-right'}`}
                                style={{ animationDelay: `${i * 0.1}s` }}>
                                {/* Dot on line */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full border-4 border-white shadow-lg z-10"
                                    style={{ background: step.color, top: '24px' }} />

                                {/* Card - left half on desktop */}
                                <div className={`ml-16 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                                    <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-100/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                        <div className={`flex items-start gap-3 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                                            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-inner"
                                                style={{ background: step.color + '20' }}>
                                                {step.icon}
                                            </div>
                                            <div>
                                                <span className="text-xs font-black uppercase tracking-wider" style={{ color: step.color }}>
                                                    {step.time}
                                                </span>
                                                <h4 className="font-black text-[#002546] mt-0.5 mb-1" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                                    {step.title}
                                                </h4>
                                                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bunny - right/left half on desktop (aligned right next to the timeline dot, with perfect clearance) */}
                                <div className={`hidden md:flex md:w-5/12 items-center ${i % 2 === 0 ? 'justify-start pl-14' : 'justify-end pr-14'}`}>
                                    <BunnyDayPose color={step.color} pose={step.bunnyPose} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

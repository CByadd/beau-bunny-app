export const Curriculum = () => {
    const subjects = [
        { title: 'Art & Craft', icon: '🎨', desc: 'Fine motor skill building — drawing, coloring, clay, and paper craft activities', color: '#ef4444', bg: 'linear-gradient(135deg, #fef2f2, #fee2e2)' },
        { title: 'Phonics', icon: '🎵', desc: 'Children learn letter sounds and begin their journey to reading fluency', color: '#9333ea', bg: 'linear-gradient(135deg, #f5f3ff, #ede9fe)' },
        { title: 'Rhymes', icon: '🎶', desc: 'Animated nursery rhymes prepare the child\'s ear, voice, and brain for language', color: '#ec4899', bg: 'linear-gradient(135deg, #fdf2f8, #fce7f3)' },
        { title: 'Stories', icon: '📚', desc: 'Beautifully illustrated stories impart values and mould young minds lovingly', color: '#0ea5e9', bg: 'linear-gradient(135deg, #f0f9ff, #e0f2fe)' },
        { title: 'Values', icon: '💛', desc: 'Stories with morals build a strong foundation for becoming a better human being', color: '#f59e0b', bg: 'linear-gradient(135deg, #fffbeb, #fef9c3)' },
        { title: 'EVS', icon: '🌿', desc: 'Curious exploration of nature and environment through activities and stories', color: '#10b981', bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' },
        { title: 'English', icon: '📝', desc: 'Love for language through music, animation, visual tasks and theme exercises', color: '#3b82f6', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },
        { title: 'Maths', icon: '🔢', desc: 'Number concepts taught through fun play-based activities and animations', color: '#f59e0b', bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)' },
    ];

    return (
        <section id="curriculum" className="py-24 px-5 md:px-8 relative overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #fdf8ff 0%, #f0f8ff 100%)' }}>
            <div className="blob-bg blob-purple float-2" style={{ width: 350, height: 350, top: '-80px', right: '-50px' }} />
            <div className="blob-bg blob-blue float-4" style={{ width: 280, height: 280, bottom: '-40px', left: '-30px' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <div className="section-label section-label-blue mx-auto w-fit mb-4">
                        <span className="material-symbols-outlined text-[16px]">verified</span>
                        Smart Kindergarten Curriculum
                    </div>
                    <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-4" style={{ fontFamily: "'Baloo 2', cursive" }}>
                        Powered by{' '}
                        <span className="gradient-text-blue">Smart Kindergarten</span>
                    </h2>
                    <p className="text-gray-500 max-w-3xl mx-auto text-lg">
                        We use the award-winning Learnware Smart Kindergarten curriculum — India's most loved kindergarten programme
                        for your youngest ones.
                    </p>

                    {/* Affiliation badge */}
                    <div className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-2xl bg-white shadow-lg border border-blue-100">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                        </div>
                        <div className="text-left">
                            <div className="text-xs font-black text-blue-600 uppercase tracking-wider">Officially Affiliated</div>
                            <div className="text-sm font-bold text-gray-800">Learnware Solutions – Smart Kindergarten</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {subjects.map((s, i) => (
                        <div key={i} className="reveal group" style={{ animationDelay: `${i * 0.08}s` }}>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100/80 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center h-full flex flex-col items-center cursor-default">
                                {/* Icon */}
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-inner group-hover:scale-110 transition-transform duration-300"
                                    style={{ background: s.bg }}>
                                    {s.icon}
                                </div>
                                <h4 className="font-black text-lg text-[#002546] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>{s.title}</h4>
                                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>

                                {/* Bottom accent */}
                                <div className="mt-4 w-8 h-1.5 rounded-full" style={{ background: s.color }} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom bunny row decoration — animations only on md+ to spare mobile CPU */}
                <div className="flex justify-center items-end gap-3 mt-16 opacity-60">
                    {['#FF5C5C', '#FF9F1C', '#FFDD57', '#10b981', '#3b82f6', '#9333ea', '#ec4899'].map((color, i) => (
                        <svg key={i} viewBox="0 0 40 50" width="40" height="50" className="hidden md:block bunny-bounce" style={{ animationDelay: `${i * 0.2}s` }}>
                            <ellipse cx="14" cy="14" rx="5" ry="12" fill={color} />
                            <ellipse cx="26" cy="14" rx="5" ry="12" fill={color} />
                            <ellipse cx="20" cy="30" rx="16" ry="14" fill={color} />
                            <circle cx="16" cy="27" r="2.5" fill="#1a1c1f" />
                            <circle cx="24" cy="27" r="2.5" fill="#1a1c1f" />
                            <ellipse cx="20" cy="33" rx="2" ry="1.5" fill="#ff8fab" />
                            <ellipse cx="20" cy="44" rx="14" ry="10" fill={color} opacity="0.8" />
                        </svg>
                    ))}
                </div>
            </div>
        </section>
    );
};

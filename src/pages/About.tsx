const milestones = [
    { year: '1990s', title: 'Sai Kids Tuition Centre Founded', desc: 'Mrs. Jeyanthi starts her educational journey in Ammapet — a tuition centre that quickly became a household name for Salem families.', icon: '🏫', color: '#f59e0b' },
    { year: 'Early 2000s', title: "Salem's First Handwriting Centre", desc: 'Pioneered a dedicated handwriting improvement programme — a first of its kind in Salem, setting a benchmark others followed.', icon: '✍️', color: '#3b82f6' },
    { year: '2000s', title: 'International Recognition — PAMA, USA', desc: 'Awarded Best Teacher for Abacus by PAMA, USA — one of the rare Salem educators to earn international acclaim.', icon: '🏆', color: '#10b981' },
    { year: '30 Years', title: '20,000+ Children Nurtured', desc: 'Three decades of nurturing — thousands of Salem students who passed through Sai Kids are now parents themselves.', icon: '👨‍👩‍👧‍👦', color: '#9333ea' },
    { year: 'Now ✨', title: 'Beau Bunnys Play School is Born!', desc: 'A TNED approved, Smart Kindergarten powered play school in Indira Nagar — bringing world-class early education to Salem\'s youngest children.', icon: '🐰', color: '#FF5C5C', highlight: true },
];

const BunnyReading = ({ color }: { color: string }) => (
    <svg viewBox="0 0 60 70" width="60" height="70" xmlns="http://www.w3.org/2000/svg" className="bunny-reading flex-shrink-0">
        <ellipse cx="18" cy="16" rx="6" ry="14" fill={color} opacity="0.8" />
        <ellipse cx="18" cy="17" rx="3.5" ry="10" fill="#ffb3c6" />
        <ellipse cx="36" cy="16" rx="6" ry="14" fill={color} opacity="0.8" />
        <ellipse cx="36" cy="17" rx="3.5" ry="10" fill="#ffb3c6" />
        <ellipse cx="27" cy="36" rx="19" ry="17" fill={color} />
        <circle cx="21" cy="31" r="3" fill="#1a1c1f" />
        <circle cx="33" cy="31" r="3" fill="#1a1c1f" />
        <circle cx="22" cy="30" r="1.5" fill="white" />
        <circle cx="34" cy="30" r="1.5" fill="white" />
        <ellipse cx="27" cy="39" rx="2.5" ry="2" fill="#ff8fab" />
        <path d="M 21 44 Q 27 50 33 44" fill="none" stroke="#ff8fab" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="27" cy="57" rx="17" ry="13" fill={color} opacity="0.8" />
        {/* Book */}
        <rect x="10" y="52" width="34" height="22" rx="3" fill="#fff" stroke={color} strokeWidth="2" />
        <line x1="27" y1="52" x2="27" y2="74" stroke={color} strokeWidth="1.5" />
        <line x1="14" y1="58" x2="24" y2="58" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="14" y1="62" x2="24" y2="62" stroke={color} strokeWidth="1" opacity="0.5" />
        <line x1="30" y1="58" x2="40" y2="58" stroke={color} strokeWidth="1" opacity="0.5" />
    </svg>
);

export const About = () => {
    return (
        <div id="about" className="w-full">
            {/* Our Story */}
            <section className="py-24 px-5 md:px-8 relative overflow-hidden bg-white">
                <div className="blob-bg blob-orange float-1" style={{ width: 350, height: 350, top: '-80px', right: '-50px' }} />
                <div className="blob-bg blob-pink float-3" style={{ width: 300, height: 300, bottom: '-60px', left: '-30px' }} />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="section-label section-label-orange mx-auto w-fit">
                            📖 Our Story
                        </div>
                        <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-4" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            Three Decades of Love,{' '}
                            <br />
                            One{' '}
                            <span className="gradient-text-orange">New Beginning</span>
                        </h2>
                        <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
                            Beau Bunnys Play School is not just a new school — it is the newest chapter of a 30-year story of dedication
                            to children's education in Salem, carried forward by the family behind Sai Kids Academy, Ammapet.
                        </p>
                    </div>

                    {/* Founders */}
                    <div className="flex flex-col gap-20 md:gap-32 mt-8 mb-8">
                        {/* Mrs. Jeyanthi */}
                        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center group">
                            {/* Photo Column */}
                            <div className="w-full md:w-5/12 relative">
                                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 group-hover:-translate-y-2 transition-transform duration-700">
                                    <img src="https://images.unsplash.com/photo-1612349317150-e410f624c427?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" alt="Mrs. Jeyanthi" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                                {/* Elegant background accent */}
                                <div className="absolute -inset-4 bg-orange-50 rounded-3xl -z-10 transform translate-x-3 translate-y-3 group-hover:translate-x-5 group-hover:translate-y-5 transition-transform duration-700 border border-orange-100"></div>
                            </div>

                            {/* Content Column */}
                            <div className="w-full md:w-7/12 flex flex-col justify-center">
                                <div className="flex items-center gap-4 mb-5">
                                    <div className="h-px w-12 bg-orange-300"></div>
                                    <span className="text-orange-600 text-[13px] font-bold uppercase tracking-[0.2em]">Founder & Principal</span>
                                </div>
                                
                                <h3 className="font-bold text-4xl md:text-5xl text-[#002546] mb-5 tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                    Mrs. Jeyanthi
                                </h3>
                                
                                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-[13px] font-semibold text-gray-500 uppercase tracking-wide">
                                    <span>MA</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span>M.Ed.</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span>M.Phil.</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span className="text-orange-600 flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px]">military_tech</span> Best Teacher Award, PAMA USA</span>
                                </div>
                                
                                <p className="text-gray-600 text-[17px] leading-relaxed mb-10 font-light">
                                    Mrs. Jeyanthi is Salem's pioneering educator with over <strong className="font-semibold text-gray-900">30 years of experience</strong> through Sai Kids Tuition Centre, Ammapet. She was the very first person in Salem to introduce a dedicated handwriting coaching centre. Over three decades, she has directly shaped the lives of more than <strong className="font-semibold text-[#002546]">20,000 children</strong>.
                                </p>
                                
                                <div className="relative pl-10 border-l-2 border-orange-100">
                                    <span className="absolute left-3 -top-4 text-5xl text-orange-200 font-serif leading-none">"</span>
                                    <p className="text-[19px] text-gray-800 font-serif italic leading-relaxed pt-2">
                                        Education is not just about academics — it is about helping a child discover who they are.
                                        At Beau Bunnys, every morning begins with a prayer, a warm smile, and the belief that the child
                                        in front of us holds infinite potential.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Dr. Sibikar */}
                        <div className="flex flex-col md:flex-row-reverse gap-10 md:gap-16 items-center group">
                            {/* Photo Column */}
                            <div className="w-full md:w-5/12 relative">
                                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 group-hover:-translate-y-2 transition-transform duration-700">
                                    <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782502436/aew0ydzubbxfml4o1ot1.jpg" alt="Dr. Sibikar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                </div>
                                {/* Elegant background accent */}
                                <div className="absolute -inset-4 bg-blue-50 rounded-3xl -z-10 transform -translate-x-3 translate-y-3 group-hover:-translate-x-5 group-hover:translate-y-5 transition-transform duration-700 border border-blue-100"></div>
                            </div>

                            {/* Content Column */}
                            <div className="w-full md:w-7/12 flex flex-col justify-center">
                                <div className="flex items-center gap-4 mb-5 md:self-end">
                                    <div className="h-px w-12 bg-blue-300 md:order-2"></div>
                                    <span className="text-blue-600 text-[13px] font-bold uppercase tracking-[0.2em] md:order-1">Correspondent</span>
                                </div>
                                
                                <h3 className="font-bold text-4xl md:text-5xl text-[#002546] mb-5 tracking-tight md:text-right" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                                    Dr. Sibikar
                                </h3>
                                
                                <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8 text-[13px] font-semibold text-gray-500 uppercase tracking-wide md:justify-end">
                                    <span className="text-blue-600 flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px]">medical_services</span> Pediatric Dentist & Fellow (IBOI)</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span>BDS</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span>MDS</span>
                                    <span className="w-1 h-1 rounded-full bg-gray-300 self-center"></span>
                                    <span>PGDHCM</span>
                                </div>
                                
                                <p className="text-gray-600 text-[17px] leading-relaxed mb-10 font-light md:text-right">
                                    Dr. Sibikar is a Pediatric Dentist (MDS) and the Correspondent of Beau Bunnys Play School. He brings
                                    a deep understanding of holistic child development — physical, cognitive, and emotional — ensuring
                                    the highest standards of early childhood education, safety, and care.
                                </p>
                                
                                <div className="relative pl-10 md:pl-0 md:pr-10 border-l-2 md:border-l-0 md:border-r-2 border-blue-100 md:text-right">
                                    <span className="absolute left-3 md:left-auto md:right-3 -top-4 text-5xl text-blue-200 font-serif leading-none rotate-0 md:rotate-180">"</span>
                                    <p className="text-[19px] text-gray-800 font-serif italic leading-relaxed pt-2">
                                        As a pediatric dentist, I see firsthand how the foundation built in their earliest years shapes
                                        everything that follows. Beau Bunnys was born from a simple belief: Salem's youngest children
                                        deserve a school that combines the warmth of family with world-class curriculum.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition */}
            <section className="py-24 px-5 md:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #fdf8ff 0%, #f0f8ff 100%)' }}>
                <div className="blob-bg blob-purple float-2" style={{ width: 300, height: 300, top: '-50px', right: '5%' }} />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="section-label section-label-purple mx-auto w-fit">
                            🏆 Awards & Recognition
                        </div>
                        <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            A Lifetime of{' '}
                            <span className="gradient-text-purple">Milestones</span>
                        </h2>
                        <p className="text-gray-500">Earned through decades of dedication to children in Salem</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { emoji: '🏆', title: 'Best Teacher — Abacus', desc: 'Mrs. Jeyanthi (PAMA, USA) — international recognition for excellence in abacus education', color: '#f59e0b', bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)' },
                            { emoji: '✍️', title: "Salem's First Handwriting Centre", desc: 'Pioneered a dedicated handwriting improvement program — first for the city', color: '#3b82f6', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },
                            { emoji: '🏫', title: 'Tuition Centre Pioneer', desc: 'Three decades of establishing Sai Kids Tuition Centre — a Salem landmark since the 1990s', color: '#9333ea', bg: 'linear-gradient(135deg, #f5f3ff, #ede9fe)' },
                            { emoji: '👧', title: '20,000+ Children Trained', desc: 'Three decades of teaching, mentoring and transforming young lives across Salem', color: '#10b981', bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' },
                        ].map((item, i) => (
                            <div key={i} className="reveal text-center group flex flex-col h-full" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center h-full flex-1">
                                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-inner group-hover:scale-110 transition-transform flex-shrink-0"
                                        style={{ background: item.bg }}>
                                        {item.emoji}
                                    </div>
                                    <h4 className="font-black text-[#002546] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>{item.title}</h4>
                                    <p className="text-xs text-gray-500 leading-relaxed flex-grow">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="py-24 px-5 md:px-8 bg-white relative overflow-hidden">
                <div className="blob-bg blob-orange float-1" style={{ width: 250, height: 250, bottom: '-30px', right: '10%' }} />

                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <div className="section-label section-label-blue mx-auto w-fit">
                            🗺️ Our Journey
                        </div>
                        <h2 className="font-black text-4xl md:text-5xl text-[#002546] mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>
                            From Sai Kids to{' '}
                            <span className="gradient-text-orange">Beau Bunnys</span>
                        </h2>
                        <p className="text-gray-500">A legacy that grew, evolved, and opened a new door for Salem's littlest learners</p>
                    </div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-1 rounded-full"
                            style={{ background: 'linear-gradient(to bottom, #f59e0b, #3b82f6, #10b981, #9333ea, #FF5C5C)' }} />

                        <div className="space-y-10">
                            {milestones.map((item, i) => (
                                <div key={i} className="relative pl-20 reveal" style={{ animationDelay: `${i * 0.12}s` }}>
                                    {/* Timeline dot */}
                                    <div className={`absolute left-0 w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-lg border-4 border-white z-10 ${item.highlight ? 'animate-pulse-ring' : ''}`}
                                        style={{
                                            background: item.highlight 
                                                ? `linear-gradient(135deg, ${item.color}, #FF9F1C)` 
                                                : `linear-gradient(135deg, ${item.color}30, ${item.color}15), #ffffff`
                                        }}>
                                        {item.icon}
                                    </div>

                                    <div className={`rounded-2xl p-6 border ${item.highlight ? 'shadow-xl' : 'bg-white shadow-sm border-gray-100'}`}
                                        style={item.highlight ? { background: `linear-gradient(135deg, ${item.color}15, ${item.color}05)`, borderColor: item.color + '40' } : {}}>
                                        <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6">
                                            <div className={`text-sm font-black min-w-[90px] pt-1 ${item.highlight ? '' : 'text-gray-400'}`}
                                                style={item.highlight ? { color: item.color } : {}}>
                                                {item.year}
                                            </div>
                                            <div>
                                                <h4 className="font-black text-lg text-[#002546] mb-1" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                                    {item.title}
                                                </h4>
                                                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

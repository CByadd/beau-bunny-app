import { useState } from 'react';
import { SmoothImage } from './SmoothImage';
import img2 from '../assets/IMG-20260604-WA0002.webp';
import img3 from '../assets/IMG-20260604-WA0003.webp';
import img8 from '../assets/IMG-20260604-WA0008.webp';
import img10 from '../assets/IMG-20260604-WA0010.webp';

const galleryImages = [
    {
        src: img2,
        title: 'Creative Learning',
        tag: 'Classroom',
        desc: 'Interactive hands-on activities fostering creativity and teamwork.'
    },
    {
        src: img3,
        title: 'Indoor Play Zone',
        tag: 'Play Area',
        desc: 'Safe and vibrant indoor spaces designed for sensory exploration.'
    },
    {
        src: img8,
        title: 'Sensory Activities',
        tag: 'Activity',
        desc: 'Engaging learning tools powered by the Smart Kindergarten curriculum.'
    },
    {
        src: img10,
        title: 'Joyful Classrooms',
        tag: 'Smart Class',
        desc: 'Spacious and cheerful environments where learning is a celebration.'
    }
];

export const Gallery = () => {
    const [selectedImage, setSelectedImage] = useState<number | null>(null);

    const openLightbox = (index: number) => setSelectedImage(index);
    const closeLightbox = () => setSelectedImage(null);

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedImage !== null) {
            setSelectedImage((selectedImage + 1) % galleryImages.length);
        }
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (selectedImage !== null) {
            setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length);
        }
    };

    return (
        <section id="gallery" className="py-24 px-5 md:px-10 bg-slate-50 relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(255,159,28,0.06) 0%, transparent 65%)', filter: 'blur(50px)' }} />
            <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(13,59,110,0.05) 0%, transparent 65%)', filter: 'blur(60px)' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest bg-orange-50 text-orange-600 border border-orange-100 mb-5">
                        <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>photo_library</span>
                        Our Gallery
                    </div>
                    <h2 className="font-black text-4xl md:text-[48px] leading-tight text-[#0f1a2e]" style={{ fontFamily: "'Baloo 2', cursive" }}>
                        Moments of <span className="gradient-text-orange">Joy & Learning</span>
                    </h2>
                    <p className="text-gray-400 mt-4 text-[15px] leading-relaxed">
                        A glimpse inside the beautiful classrooms, play zones, and daily activities of our little bunnies.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[220px]">
                    {[
                        { src: img2, span: 'md:col-span-2 md:row-span-2' },
                        { src: img3, span: 'md:col-span-1 md:row-span-1' },
                        { src: img8, span: 'md:col-span-1 md:row-span-1' },
                        { src: img10, span: 'md:col-span-3 md:row-span-2' }
                    ].map((img, i) => (
                        <div
                            key={i}
                            onClick={() => openLightbox(i)}
                            className={`reveal group cursor-pointer overflow-hidden rounded-3xl border border-gray-100/50 shadow-md hover:shadow-xl transition-all duration-300 relative ${img.span}`}
                            style={{ animationDelay: `${i * 0.08}s` }}
                        >
                            <SmoothImage
                                src={img.src}
                                alt={`Gallery image ${i + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                containerClassName="w-full h-full"
                            />
                            {/* Zoom Icon Overlay */}
                            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-orange-500 scale-75 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                                    <span className="material-symbols-outlined text-[24px]">zoom_in</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            {selectedImage !== null && (
                <div
                    onClick={closeLightbox}
                    className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 transition-all duration-300"
                >
                    {/* Close button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10"
                    >
                        <span className="material-symbols-outlined text-[24px]">close</span>
                    </button>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevImage}
                        className="absolute left-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10"
                    >
                        <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
                    </button>
                    <button
                        onClick={nextImage}
                        className="absolute right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/10"
                    >
                        <span className="material-symbols-outlined text-[24px]">arrow_forward_ios</span>
                    </button>

                    {/* Content */}
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-w-5xl w-full max-h-[80vh] flex flex-col items-center justify-center gap-4"
                    >
                        <img
                            src={galleryImages[selectedImage].src}
                            alt={galleryImages[selectedImage].title}
                            className="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
                        />
                        <div className="text-center text-white px-6">
                            <span className="text-[10px] font-black uppercase tracking-wider text-orange-400 bg-orange-950/50 border border-orange-500/20 px-2.5 py-0.5 rounded-full">
                                {galleryImages[selectedImage].tag}
                            </span>
                            <h3 className="font-black text-2xl mt-2 mb-1" style={{ fontFamily: "'Baloo 2', cursive" }}>
                                {galleryImages[selectedImage].title}
                            </h3>
                            <p className="text-gray-300 text-sm max-w-md mx-auto">
                                {galleryImages[selectedImage].desc}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

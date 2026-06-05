import React, { useState, useEffect, useRef } from 'react';

interface SmoothImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  containerClassName?: string;
}

export const SmoothImage: React.FC<SmoothImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Check if the image has already completed loading from cache
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [src]);

  return (
    <div className={`relative ${isLoaded ? '' : 'overflow-hidden'} ${containerClassName}`}>
      {/* Soft shimmer placeholder skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-100/80 dark:bg-slate-800/40 animate-pulse flex items-center justify-center">
          <div className="w-10 h-10 rounded-full border-2 border-orange-200/50 border-t-orange-500 animate-spin" />
        </div>
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`transition-all duration-700 ease-out ${
          isLoaded 
            ? 'opacity-100 scale-100 filter-none' 
            : 'opacity-0 scale-95 blur-sm'
        } ${className}`}
        {...props}
      />
    </div>
  );
};

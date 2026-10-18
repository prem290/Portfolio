import React, { useState } from 'react';
import { User } from 'lucide-react';

interface ProfilePhotoProps {
  src: string;
  alt: string;
  className?: string;
}

export const ProfilePhoto: React.FC<ProfilePhotoProps> = ({
  src,
  alt,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className={`relative group inline-block ${className}`}>
      {/* Outer subtle violet-to-cyan gradient background with soft glow on hover */}
      <div className="absolute -inset-1 bg-gradient-to-tr from-[#8B5CF6] via-[#6366F1] to-[#22D3EE] rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition duration-500 group-hover:duration-300" />

      {/* Frame Container */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-3xl p-1 bg-gradient-to-tr from-[#8B5CF6]/80 via-white/10 to-[#22D3EE]/80 shadow-2xl overflow-hidden backdrop-blur-sm">
        <div className="w-full h-full rounded-[22px] overflow-hidden bg-[#151520] flex items-center justify-center relative">
          {!imageError ? (
            <>
              {/* Skeleton placeholder while loading */}
              {!imageLoaded && (
                <div className="absolute inset-0 bg-[#151520] animate-pulse flex items-center justify-center text-zinc-500">
                  <User className="w-16 h-16 animate-bounce opacity-30 text-[#8B5CF6]" />
                </div>
              )}
              <img
                src={src}
                alt={alt}
                onError={() => setImageError(true)}
                onLoad={() => setImageLoaded(true)}
                className={`w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                loading="eager"
              />
            </>
          ) : (
            /* Fallback placeholder if image is missing */
            <div className="flex flex-col items-center justify-center text-center p-6 space-y-3 bg-[#151520] w-full h-full border border-dashed border-zinc-700">
              <div className="w-20 h-20 rounded-full bg-zinc-800/80 flex items-center justify-center border border-zinc-600">
                <User className="w-10 h-10 text-[#8B5CF6]" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                YOUR PHOTO HERE
              </p>
              <p className="text-[11px] text-zinc-500 max-w-[180px]">
                Place photo at public/images/profile.jpg
              </p>
            </div>
          )}

          {/* Restrained glass overlay at bottom */}
          <div className="absolute inset-x-0 bottom-0 py-2.5 px-4 bg-gradient-to-t from-[#0A0A0F]/90 via-[#0A0A0F]/50 to-transparent flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono tracking-wider text-zinc-300 font-medium">
              AI/ML Specialization
            </span>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22D3EE] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22D3EE]"></span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

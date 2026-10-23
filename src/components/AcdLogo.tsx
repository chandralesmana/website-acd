'use client';

import React from 'react';
import Image from 'next/image';

interface AcdLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AcdLogo: React.FC<AcdLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const sizeMap = {
    sm: 'h-8 md:h-9 w-auto',
    md: 'h-10 md:h-11 w-auto',
    lg: 'h-14 md:h-16 w-auto',
  };

  return (
    <div className={`flex items-center ${className}`}>
      {/* Sleek black badge to preserve authentic white script & vibrant colors */}
      <div className="bg-black rounded-lg px-2.5 py-1 shadow-sm flex items-center border border-neutral-800 transition-transform hover:scale-[1.02]">
        <Image
          src="/images/acd-logo.webp"
          alt="ACD By. Dona Collection"
          width={180}
          height={95}
          className={`${sizeMap[size]} object-contain`}
          priority
        />
      </div>
    </div>
  );
};

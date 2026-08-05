import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "", iconOnly = false }) => {
  const isDark = className.includes("dark");

  return (
    <div className={`flex items-center select-none ${className}`}>
      {/* 
        We render the brand logo image (/logo.png).
        - On dark background (isDark = true), we apply "brightness-0 invert" 
          to make the logo monochrome white so it stands out cleanly on slate-900.
        - Otherwise, we render it in its original cyan and black colors.
      */}
      <div className={`relative flex items-center ${isDark ? "bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-750/50" : ""}`}>
        <Image
          src="/logo.png"
          alt="Guruji Surgical Centre"
          width={220}
          height={68}
          className="h-10 md:h-12 w-auto object-contain transition-all duration-200"
          priority
        />
      </div>
    </div>
  );
};

export default Logo;

import React from 'react';

interface PlaceMateLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  subText?: string;
}

export const PlaceMateLogo: React.FC<PlaceMateLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  subText = 'JSSATEB Placement Portal'
}) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className={`${sizeMap[size]} rounded-xl bg-[#09090b] p-1 border border-[#3f6212]/80 hover:border-[#65a30d] shadow-lg shadow-[#3f6212]/30 flex items-center justify-center shrink-0 transition-all overflow-hidden group`}>
        <img
          src="/placemate_logo.svg"
          alt="PlaceMate Logo JSSATEB"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform"
          referrerPolicy="no-referrer"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-xl tracking-tight text-[#fafafa]">
              Place<span className="text-[#bef264]">Mate</span>
            </span>
            <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded border bg-[#3f6212]/30 text-[#bef264] border-[#65a30d]/60">
              JSSATEB
            </span>
          </div>
          {subText && (
            <p className="text-[11px] text-[#a1a1aa] font-mono leading-tight">
              {subText}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

import React from 'react';

export function Logo({ className = "w-8 h-8", withText = false, lang }: { className?: string, withText?: boolean, lang?: string }) {
  return (
    <div className={`flex items-center gap-3 ${withText ? '' : 'justify-center'}`}>
      <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Top light blue */}
          <path d="M50 0 H100 V32 H0 Z" fill="#72CFF8" />
          {/* Middle cyan */}
          <path d="M0 34 V66 H100 L50 34 Z" fill="#20A6FF" />
          {/* Bottom dark blue */}
          <path d="M0 68 H50 V100 Z" fill="#196BFE" />
        </svg>
      </div>
      
      {withText && (
        <div>
          <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white block leading-none font-display">FinanceBro</span>
        </div>
      )}
    </div>
  );
}

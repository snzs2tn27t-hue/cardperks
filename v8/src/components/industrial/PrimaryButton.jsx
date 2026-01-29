import React from 'react';

const PrimaryButton = ({ children, onClick, className = '' }) => {
    return (
        <button
            onClick={onClick}
            className={`
                relative group px-6 py-3 
                bg-industrial-safety text-white font-bold 
                 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.19,1,0.22,1)]
                hover:bg-industrial-safety-hover
                active:scale-[0.99]
                ${className}
            `}
        >
            {/* Ghost Border */}
            <span className="absolute inset-0 border-2 border-industrial-safety opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-300 ease-out pointer-events-none" />

            <span className="relative z-10 flex items-center justify-center gap-2 uppercase tracking-wider text-sm">
                {children}
            </span>
        </button>
    );
};

export default PrimaryButton;

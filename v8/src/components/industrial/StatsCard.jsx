import React from 'react';

const StatsCard = ({ title, value, subtext, icon }) => {
    return (
        <div className="relative p-6 bg-theme-surface border border-theme-border overflow-hidden min-h-[140px] flex flex-col justify-between group">
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-industrial-steel opacity-50"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-industrial-steel opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-industrial-steel opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-industrial-steel opacity-50"></div>

            {/* Scanning Line Animation */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-industrial-safety/50 shadow-[0_0_10px_#FF6B35] animate-scan opacity-0 group-hover:opacity-100 pointer-events-none"></div>

            <div className="flex justify-between items-start mb-2">
                <h3 className="text-industrial-steel text-xs font-mono font-bold tracking-widest uppercase">// {title}</h3>
                {icon && <span className="material-symbols-outlined text-industrial-safety">{icon}</span>}
            </div>

            <div className="relative z-10">
                <div className="text-3xl font-bold text-white mb-1 font-industrial-heading tracking-tight">{value}</div>
                {subtext && <div className="text-xs text-theme-text-muted font-mono">{subtext}</div>}
            </div>
        </div>
    );
};

export default StatsCard;

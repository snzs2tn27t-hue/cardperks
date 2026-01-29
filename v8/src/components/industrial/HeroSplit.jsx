import React from 'react';
import PrimaryButton from './PrimaryButton';

const HeroSplit = () => {
    return (
        <div className="relative w-full min-h-[600px] flex border-y border-theme-border bg-theme-bg overflow-hidden">
            {/* Hard Vertical Divider */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-theme-border z-20 hidden md:block"></div>

            {/* Left Side: Messaging */}
            <div className="w-full md:w-1/2 p-12 md:p-20 flex flex-col justify-center relative z-10">
                {/* Background Grain/Noise is global, but we can add specific texture if needed */}
                <div className="mb-6">
                    <div className="inline-block px-3 py-1 mb-4 border border-industrial-safety/30 bg-industrial-safety/10 text-industrial-safety font-mono text-xs font-bold tracking-widest uppercase">
                        // SYSTEM_READY
                    </div>
                    <h1 className="font-industrial-heading text-5xl md:text-7xl text-white leading-[0.9] mb-6">
                        MECHANICAL <br />
                        <span className="text-industrial-safety">PRECISION</span>
                    </h1>
                    <p className="font-mono text-industrial-steel text-sm md:text-base max-w-md leading-relaxed">
                        ENGINEERED FOR EFFICIENCY. RUGGED UTILITY MEETS PREMIUM AESTHETICS.
                        DEPLOYING FINANCIAL CLARITY IN 3... 2... 1...
                    </p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <PrimaryButton>INITIATE PROTOCOL</PrimaryButton>
                    <button className="px-6 py-3 border border-theme-border text-industrial-steel font-mono text-sm font-bold uppercase tracking-wider hover:bg-theme-surface hover:text-white transition-colors">
                        VIEW_DATA_LOGS
                    </button>
                </div>
            </div>

            {/* Right Side: Titanium Card & Blueprint Grid */}
            <div className="hidden md:flex w-1/2 bg-[#14181C] relative items-center justify-center overflow-hidden">
                {/* Blueprint Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>

                {/* Floating Titanium Card */}
                <div className="relative w-[340px] h-[220px] bg-gradient-to-br from-[#E2E2E2] to-[#9CA3AF] rounded-xl shadow-industrial-lift transform rotate-[-5deg] animate-none hover:rotate-0 transition-transform duration-500 ease-out z-10 group">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay rounded-xl"></div>
                    <div className="absolute top-6 right-6 font-mono text-black/50 text-xs tracking-widest">TITANIUM</div>
                    <div className="absolute bottom-6 left-6 text-black font-industrial-heading tracking-widest text-lg">
                        LAKSHYA <br /> 8492 1029 4829
                    </div>
                    {/* Card Shine/Sheen */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-xl"></div>
                </div>

                {/* Recessed Panel Shadow/Depth */}
                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.8)] pointer-events-none"></div>
            </div>
        </div>
    );
};

export default HeroSplit;

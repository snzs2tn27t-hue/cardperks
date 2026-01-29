import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { latestInsights } from '../data/guides';
import { popularVouchers, allVouchers, categories } from '../data/vouchers';
import { getFeaturedCards, allCards } from '../data/creditCards';
import { bankingTiers } from '../data/banking';
import Footer from '../components/layout/Footer';

// Scroll Reveal Component
const RevealOnScroll = ({ children, className = '', delay = 0 }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

// Counter Component
const CountUp = ({ end, prefix = '', suffix = '', duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);

            // Easing function (easeOutExpo)
            const ease = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);

            setCount(Math.floor(end * ease));

            if (percentage < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [isVisible, end, duration]);

    return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

// 3D Tilt Card Component
const TiltCard = ({ children, className = '' }) => {
    const ref = useRef(null);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        const rotateX = (0.5 - y) * 15;
        const rotateY = (x - 0.5) * 15;
        ref.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
        if (!ref.current) return;
        ref.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    return (
        <div
            ref={ref}
            className={`transition-transform duration-300 ${className}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {children}
        </div>
    );
};

export default function Home() {
    const featuredCards = getFeaturedCards(4);
    const topVouchers = [...popularVouchers, ...allVouchers.slice(0, 5)];

    const tools = [
        { title: 'Effective Price', icon: 'calculate', link: '/tools/effective-price', color: 'text-blue-400', bg: 'bg-blue-500/20', glow: 'hover:shadow-blue-500/30', desc: 'Calculate true value after rewards' },
        { title: 'Points Transfer', icon: 'currency_exchange', link: '/tools/points-transfer', color: 'text-purple-400', bg: 'bg-purple-500/20', glow: 'hover:shadow-purple-500/30', desc: 'Optimize point conversions' },
        { title: 'MCC Finder', icon: 'qr_code_scanner', link: '/tools/mcc', color: 'text-emerald-400', bg: 'bg-emerald-500/20', glow: 'hover:shadow-emerald-500/30', desc: 'Find merchant category codes' },
        { title: 'Milestones', icon: 'flag', link: '/tools/milestones', color: 'text-amber-400', bg: 'bg-amber-500/20', glow: 'hover:shadow-amber-500/30', desc: 'Track spending milestones' },
        { title: 'Where To Swipe', icon: 'swipe', link: '/tools/swipe', color: 'text-pink-400', bg: 'bg-pink-500/20', glow: 'hover:shadow-pink-500/30', desc: 'Best card for each purchase' },
        { title: 'Lounge Access', icon: 'airline_seat_recline_extra', link: '/tools/lounge', color: 'text-cyan-400', bg: 'bg-cyan-500/20', glow: 'hover:shadow-cyan-500/30', desc: 'Airport lounge finder' },
    ];

    return (
        <div className="min-h-screen bg-theme-bg text-theme-text-primary overflow-x-hidden font-sans selection:bg-theme-accent/30">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute top-[-30%] left-[-20%] w-[70%] h-[70%] rounded-full bg-gradient-to-br from-theme-accent/10 to-transparent blur-[150px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-30%] right-[-20%] w-[70%] h-[70%] rounded-full bg-gradient-to-tl from-purple-500/10 to-transparent blur-[150px] animate-pulse-slow delay-1000"></div>
                <div className="absolute top-[40%] left-[50%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-blue-500/5 to-transparent blur-[120px] animate-pulse-slow delay-500"></div>
            </div>

            <div className="relative z-10">
                {/* HERO SECTION */}
                <section className="pt-28 pb-20 px-4 md:px-8">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="text-center max-w-4xl mx-auto">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-theme-surface/50 border border-theme-border backdrop-blur-md mb-8">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    <span className="text-xs font-bold uppercase tracking-widest text-theme-text-secondary">Your Financial Command Center</span>
                                </div>

                                <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6">
                                    <span className="text-theme-text-primary">Master Your</span>
                                    <br />
                                    <span className="text-gradient-gold">Card Rewards</span>
                                </h1>

                                <p className="text-lg md:text-xl text-theme-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
                                    The ultimate platform for credit card optimization, voucher tracking, and maximizing every rupee you spend.
                                </p>

                                <div className="flex flex-wrap justify-center gap-4 mb-16">
                                    <Link to="/cards" className="group px-8 py-4 bg-theme-accent text-theme-bg font-bold rounded-2xl hover:bg-theme-accent-dim transition-all flex items-center gap-3 shadow-lg shadow-theme-accent/20 hover:shadow-xl hover:shadow-theme-accent/30">
                                        Explore Cards
                                        <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                    </Link>
                                    <Link to="/vouchers" className="px-8 py-4 bg-theme-surface border border-theme-border text-theme-primary font-bold rounded-2xl hover:bg-theme-surface-hover hover:border-theme-accent/40 transition-all">
                                        Browse Vouchers
                                    </Link>
                                </div>
                            </div>
                        </RevealOnScroll>

                        {/* Stats Bar */}
                        <RevealOnScroll delay={200}>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                                {[
                                    { value: allCards.length, suffix: '+', label: 'Credit Cards', icon: 'credit_card' },
                                    { value: categories.length, suffix: '+', label: 'Voucher Categories', icon: 'sell' },
                                    { value: 7, label: 'Powerful Tools', icon: 'build' },
                                    { value: bankingTiers.length, suffix: '+', label: 'Banking Tiers', icon: 'account_balance' },
                                ].map((stat, idx) => (
                                    <div key={idx} className="text-center p-6 rounded-2xl bg-theme-surface/30 border border-theme-border backdrop-blur-md hover:bg-theme-surface/50 transition-all">
                                        <span className="material-symbols-outlined text-2xl text-theme-accent mb-2 block">{stat.icon}</span>
                                        <div className="text-3xl md:text-4xl font-bold text-theme-primary mb-1">
                                            <CountUp end={stat.value} suffix={stat.suffix || ''} />
                                        </div>
                                        <div className="text-xs text-theme-text-muted uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </RevealOnScroll>
                    </div>
                </section>

                {/* FEATURED CARDS SECTION */}
                <section className="py-20 px-4 md:px-8">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                                <div>
                                    <span className="text-theme-accent font-bold uppercase tracking-widest text-xs mb-2 block">Premium Collection</span>
                                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text-primary">Featured Cards</h2>
                                </div>
                                <Link to="/cards" className="group flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors font-medium">
                                    View All Cards
                                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </Link>
                            </div>
                        </RevealOnScroll>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {featuredCards.map((card, idx) => (
                                <RevealOnScroll key={card.id || idx} delay={idx * 100}>
                                    <TiltCard>
                                        <Link to={`/cards/${card.slug || card.id}`} className="group block rounded-3xl bg-gradient-to-br from-theme-surface/60 to-theme-surface/30 border border-theme-border p-6 hover:border-theme-accent/50 transition-all overflow-hidden relative">
                                            <div className="absolute inset-0 bg-gradient-to-br from-theme-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

                                            <div className="relative z-10">
                                                <div className="aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-gray-800 to-gray-900">
                                                    {card.image ? (
                                                        <img src={card.image} alt={card.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <span className="material-symbols-outlined text-4xl text-gray-600">credit_card</span>
                                                        </div>
                                                    )}
                                                </div>

                                                <h3 className="font-bold text-theme-primary mb-1 truncate group-hover:text-theme-accent transition-colors">{card.name}</h3>
                                                <p className="text-sm text-theme-text-muted mb-3">{card.bank}</p>

                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs px-3 py-1 rounded-full bg-theme-accent/10 text-theme-accent border border-theme-accent/20">
                                                        {card.cardType?.tier || 'Premium'}
                                                    </span>
                                                    <span className="material-symbols-outlined text-theme-text-muted group-hover:text-theme-accent transition-colors">arrow_forward</span>
                                                </div>
                                            </div>
                                        </Link>
                                    </TiltCard>
                                </RevealOnScroll>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TOOLS COMMAND STRIP */}
                <section className="py-20 px-4 md:px-8 bg-theme-surface/20 border-y border-theme-border/30">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="text-center mb-12">
                                <span className="text-theme-accent font-bold uppercase tracking-widest text-xs mb-2 block">Optimization Suite</span>
                                <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text-primary">Powerful Tools</h2>
                                <p className="text-theme-text-muted mt-4 max-w-xl mx-auto">Everything you need to maximize your rewards and make smarter financial decisions.</p>
                            </div>
                        </RevealOnScroll>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {tools.map((tool, idx) => (
                                <RevealOnScroll key={idx} delay={idx * 50}>
                                    <Link to={tool.link} className={`group flex flex-col items-center p-6 rounded-2xl bg-theme-surface/40 border border-theme-border backdrop-blur-md hover:bg-theme-surface hover:scale-105 hover:shadow-xl ${tool.glow} transition-all duration-300`}>
                                        <div className={`w-14 h-14 rounded-2xl ${tool.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                            <span className={`material-symbols-outlined ${tool.color} text-2xl`}>{tool.icon}</span>
                                        </div>
                                        <span className="font-bold text-center text-theme-primary mb-1">{tool.title}</span>
                                        <span className="text-xs text-theme-text-muted text-center line-clamp-2">{tool.desc}</span>
                                    </Link>
                                </RevealOnScroll>
                            ))}
                        </div>

                        <RevealOnScroll delay={300}>
                            <div className="text-center mt-10">
                                <Link to="/tools/perk-ai" className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl hover:from-purple-500 hover:to-blue-500 transition-all shadow-lg">
                                    <span className="material-symbols-outlined">auto_awesome</span>
                                    Try Perk AI Assistant
                                </Link>
                            </div>
                        </RevealOnScroll>
                    </div>
                </section>

                {/* VOUCHERS SECTION */}
                <section className="py-20 px-4 md:px-8">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                                <div>
                                    <span className="text-theme-accent font-bold uppercase tracking-widest text-xs mb-2 block">Maximize Savings</span>
                                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text-primary">Top Vouchers</h2>
                                </div>
                                <Link to="/vouchers" className="group flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors font-medium">
                                    View All Vouchers
                                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </Link>
                            </div>
                        </RevealOnScroll>

                        <div className="overflow-x-auto pb-4 -mx-4 px-4">
                            <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
                                {topVouchers.map((voucher, idx) => (
                                    <RevealOnScroll key={voucher.id || idx} delay={idx * 50}>
                                        <Link to="/vouchers" className="group flex-shrink-0 w-[200px] rounded-2xl bg-theme-surface/40 border border-theme-border p-4 hover:bg-theme-surface hover:border-theme-accent/40 transition-all">
                                            <div className="w-16 h-16 rounded-xl overflow-hidden mb-3 mx-auto bg-white">
                                                <img src={voucher.image || voucher.logo} alt={voucher.name} className="w-full h-full object-cover" />
                                            </div>
                                            <h3 className="font-bold text-center text-theme-primary truncate group-hover:text-theme-accent transition-colors">{voucher.name}</h3>
                                            <p className="text-sm text-theme-accent text-center font-bold mt-1">{voucher.discount || voucher.rate}</p>
                                            <p className="text-xs text-theme-text-muted text-center mt-1 line-clamp-1">{voucher.description}</p>
                                        </Link>
                                    </RevealOnScroll>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* BANKING SECTION */}
                <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-transparent via-theme-surface/10 to-transparent">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                                <div>
                                    <span className="text-theme-accent font-bold uppercase tracking-widest text-xs mb-2 block">Premium Banking</span>
                                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text-primary">Wealth Tiers</h2>
                                </div>
                                <Link to="/banking" className="group flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors font-medium">
                                    Explore Banking
                                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </Link>
                            </div>
                        </RevealOnScroll>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {bankingTiers.map((tier, idx) => (
                                <RevealOnScroll key={tier.id} delay={idx * 100}>
                                    <Link to={`/banking/${tier.id}`} className="group block rounded-3xl bg-theme-surface/40 border border-theme-border p-6 hover:border-theme-accent/50 transition-all overflow-hidden relative">
                                        <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] transition-all" style={{ backgroundColor: `${tier.bankColor}20` }}></div>

                                        <div className="relative z-10">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white text-sm" style={{ backgroundColor: tier.bankColor }}>
                                                    {tier.bank.slice(0, 2)}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-theme-primary group-hover:text-theme-accent transition-colors">{tier.tierName}</h3>
                                                    <p className="text-xs text-theme-text-muted">{tier.bank} Bank</p>
                                                </div>
                                            </div>

                                            <p className="text-sm text-theme-text-secondary mb-4">{tier.tagline}</p>

                                            <div className="flex items-center justify-between">
                                                <span className="text-xs px-3 py-1 rounded-full bg-theme-accent/10 text-theme-accent border border-theme-accent/20">{tier.tierType}</span>
                                                <span className="material-symbols-outlined text-theme-text-muted group-hover:text-theme-accent transition-colors">arrow_forward</span>
                                            </div>
                                        </div>
                                    </Link>
                                </RevealOnScroll>
                            ))}
                        </div>
                    </div>
                </section>

                {/* INSIGHTS SECTION */}
                <section className="py-20 px-4 md:px-8">
                    <div className="container max-w-[1400px] mx-auto">
                        <RevealOnScroll>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
                                <div>
                                    <span className="text-theme-accent font-bold uppercase tracking-widest text-xs mb-2 block">Knowledge Base</span>
                                    <h2 className="font-serif text-3xl md:text-5xl font-bold text-theme-text-primary">Latest Insights</h2>
                                </div>
                                <Link to="/guides" className="group flex items-center gap-2 text-theme-text-secondary hover:text-theme-accent transition-colors font-medium">
                                    Read All Guides
                                    <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                                </Link>
                            </div>
                        </RevealOnScroll>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {latestInsights.slice(0, 2).map((guide, index) => (
                                <RevealOnScroll key={guide.id} delay={index * 150}>
                                    <Link to="/guides" className="group block relative rounded-3xl overflow-hidden aspect-[16/10] border border-theme-border hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:border-theme-accent/30 transition-all duration-500">
                                        <img src={guide.image} alt={guide.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-theme-bg via-theme-bg/80 to-transparent"></div>
                                        <div className="absolute bottom-0 left-0 p-8 w-full">
                                            <span className="inline-block px-3 py-1 mb-4 rounded-full bg-theme-accent/10 border border-theme-accent/20 text-theme-accent text-xs font-bold uppercase tracking-wider backdrop-blur-md group-hover:bg-theme-accent group-hover:text-theme-bg transition-colors">
                                                {guide.category}
                                            </span>
                                            <h3 className="font-serif text-2xl md:text-3xl font-bold text-theme-text-primary mb-2 group-hover:text-theme-accent transition-colors">
                                                {guide.title}
                                            </h3>
                                            <p className="text-theme-text-muted line-clamp-2 md:w-3/4 group-hover:text-theme-text-secondary transition-colors">
                                                {guide.description}
                                            </p>
                                        </div>
                                    </Link>
                                </RevealOnScroll>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <Footer />
            </div>
        </div>
    );
}

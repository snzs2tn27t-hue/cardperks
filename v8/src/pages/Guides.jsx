import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import {
    categories,
    tags,
    featuredGuides,
    latestInsights as staticLatestInsights,
    trendingArticles
} from '../data/guides';

// Helper to transform API data to UI model
const transformGuide = (item) => ({
    id: item.id || Math.random(),
    title: item.title,
    description: item.intro || "No description available",
    category: item.tags?.[0] || 'General',
    categoryBadge: 'Analysis',
    readTime: '5 min read',
    author: typeof item.author === 'string' ? item.author : 'VoucherTracker Team',
    authorRole: 'Contributor',
    authorImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdP6EOC2bxIrZJ2wV5QkHHBr1TOIdgu7K-sZ0-3B42UNBK6_kBa6gBRMA2Dc0Mn7xm2XS98aVm22oU-lup03B50yZp8NUUMIyMs6Tys4yE_53gz-O_HyEvdzmAqbsE23KaNMI183hqNEnN_E_oC1Pt0OGRar6rQ2OjvJG12qgH9DslCswMeWqNtK9pqTLnRVhTIJ1-iqTPCo1ffwbFgKldcT0tgb_ZlfStL65KuwwjPVBPA9ikqzgPMk4v2kmjawpEd0T2cZks4fSp',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkxQln9oDsdxHJQgjFEu-RuNGehfJYn1o_ACH1YOtzJV3Rz80fNc5fP5A__mV7qlExPcpDLtVxhJlF03gX6DRQFLHJ3dl1pgaAiwU0yHHpQcLbGKUtpSTmXvPSdg4wMJLuXAsC5MoWd6ElpgSK-xgeCpKlxD1zWOBiqDXWxbFx0KeFLv9OybVt3BvMDhzT0HuWJGkbUrYX3uHgxpB04MZVSdEUak2_seZdK1Bvl_7lIaz4SL3tZivRzaBxDbWnfV266tHi6-3_rkYR',
    featured: false,
    externalLink: item.external_link
});



export default function Guides() {
    const [selectedCategory, setSelectedCategory] = useState('wealth');
    const [searchQuery, setSearchQuery] = useState('');
    const [latestInsights, setLatestInsights] = useState(staticLatestInsights);
    const [loading, setLoading] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
    const { isFavorite, toggleFavorite, getFavoriteCount, clearFavorites, notification } = useFavorites();

    useEffect(() => {
        const fetchGuides = async () => {
            setLoading(true);
            try {
                const response = await fetch('/api/v2/pages/?type=guides.GuidePage&fields=_,id,title,intro,body,tags,author,external_link');
                if (!response.ok) throw new Error('Failed to fetch');
                const data = await response.json();
                if (data.items && data.items.length > 0) {
                    const mappedGuides = data.items.map(transformGuide);
                    setLatestInsights(prev => [...mappedGuides, ...prev]);
                }
            } catch (err) {
                console.error("Error fetching guides:", err);
                // Fallback is already set
            } finally {
                setLoading(false);
            }
        };

        fetchGuides();
    }, []);

    const handleToggleFavorite = (e, id, type) => {
        e.stopPropagation();
        e.preventDefault();
        toggleFavorite(type, id);
    };

    // Calculate total favorites across guides-related types
    const totalGuideFavorites = getFavoriteCount('guides') + getFavoriteCount('articles') + getFavoriteCount('trending');

    return (
        <div className="flex h-full w-full">
            {/* Mobile Sidebar Overlay */}
            {mobileSidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/60 z-40"
                    onClick={() => setMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar - desktop always visible, mobile as drawer */}
            <aside className={`${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative z-50 lg:z-auto w-72 flex-col border-r border-theme-border bg-theme-surface overflow-y-auto flex-shrink-0 transition-transform duration-300 h-full flex`}>
                {/* Mobile close button */}
                <div className="lg:hidden flex items-center justify-between p-4 border-b border-theme-border">
                    <span className="text-warm-white font-bold">Filters</span>
                    <button
                        onClick={() => setMobileSidebarOpen(false)}
                        className="size-8 flex items-center justify-center rounded-full bg-theme-surface-hover text-accent-dim hover:text-warm-white transition-colors"
                    >
                        <span className="material-symbols-outlined text-[20px]">close</span>
                    </button>
                </div>
                <div className="p-6">
                    {/* Search */}
                    <div className="mb-8 relative">
                        <h3 className="text-accent-secondary text-xs font-bold uppercase tracking-[0.15em] mb-3">Find Guides</h3>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-primary text-[18px]">manage_search</span>
                            <input
                                className="w-full bg-theme-bg/50 border border-theme-border rounded-lg pl-10 pr-3 py-2.5 text-sm text-warm-white focus:ring-1 focus:ring-primary focus:border-primary placeholder-theme-muted/50 outline-none transition-all shadow-inner"
                                placeholder="Search topics..."
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Categories */}
                    <h3 className="text-accent-secondary text-xs font-bold uppercase tracking-[0.15em] mb-4">Categories</h3>
                    <nav className="flex flex-col gap-1.5">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`group flex items-center justify-between px-3 py-2.5 rounded-lg transition-all ${selectedCategory === cat.id
                                    ? 'bg-theme-surface-hover border border-primary/20 hover:border-primary/50 shadow-sm'
                                    : 'border border-transparent hover:bg-theme-surface-hover hover:border-theme-border/50'
                                    }`}
                            >
                                <span className={`text-sm font-medium transition-colors ${selectedCategory === cat.id ? 'text-primary font-display tracking-wide' : 'text-accent-dim group-hover:text-warm-white'
                                    }`}>
                                    {cat.label}
                                </span>
                                {selectedCategory === cat.id && (
                                    <span className="material-symbols-outlined text-primary text-[16px]">chevron_right</span>
                                )}
                            </button>
                        ))}
                    </nav>

                    <div className="h-px bg-theme-border w-full my-8"></div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span key={tag} className="px-2.5 py-1 text-[10px] uppercase font-bold border border-theme-border bg-theme-bg/30 rounded text-accent-dim hover:border-copper hover:text-accent-secondary cursor-pointer transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>


                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-theme-bg relative scroll-smooth">
                <div className="flex-1 max-w-[1400px] mx-auto w-full p-6 md:p-8 lg:p-12 pb-24">
                    {/* Header */}
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <span className="text-accent-secondary text-xs font-bold uppercase tracking-[0.2em] mb-2 block">Editorial Hub</span>
                            <h1 className="text-4xl md:text-5xl font-display font-bold text-warm-white">Guides <span className="font-light text-accent-dim italic">&</span> Insights</h1>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Mobile filter button */}
                            <button
                                onClick={() => setMobileSidebarOpen(true)}
                                className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-lg bg-theme-surface-hover border border-theme-border text-warm-white text-sm font-medium transition-all hover:border-primary/50"
                            >
                                <span className="material-symbols-outlined text-[18px]">filter_alt</span>
                                Filters
                            </button>
                            <span className="hidden md:block text-accent-dim text-sm font-light italic">Curated for the modern investor</span>
                        </div>
                    </div>

                    {/* Featured Guides Section */}
                    <section className="mb-16">
                        <div className="flex items-end justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <span className="w-12 h-[1px] bg-gradient-to-r from-primary to-transparent"></span>
                                <h2 className="text-3xl font-display font-semibold text-warm-white tracking-widest">Featured Guides</h2>
                            </div>
                            <div className="flex gap-2">
                                <button className="size-10 rounded-full border border-theme-border text-accent-dim hover:border-primary hover:text-primary flex items-center justify-center transition-all duration-300 group bg-theme-surface hover:bg-theme-surface-hover">
                                    <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-0.5 transition-transform">arrow_back</span>
                                </button>
                                <button className="size-10 rounded-full border border-theme-border text-accent-dim hover:border-primary hover:text-primary flex items-center justify-center transition-all duration-300 group bg-theme-surface hover:bg-theme-surface-hover">
                                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[550px]">
                            {/* Main Featured */}
                            <article className="lg:col-span-8 relative h-full rounded-2xl overflow-hidden group shadow-2xl ring-1 ring-white/5 bg-theme-bg">
                                <div className="absolute inset-0 w-full h-full overflow-hidden">
                                    <div
                                        className="w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-110 saturate-[0.9]"
                                        style={{ backgroundImage: `url("${featuredGuides.main.image}")` }}
                                    ></div>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050302] via-[#050302]/70 to-transparent z-10 opacity-90"></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-[#050302]/90 via-transparent to-transparent z-10"></div>

                                <button
                                    className={`absolute top-6 right-6 z-30 size-10 flex items-center justify-center rounded-full bg-theme-surface/40 backdrop-blur-md border transition-all duration-300 ${isFavorite('guides', featuredGuides.main.id) ? 'text-red-500 border-red-500/50' : 'border-white/10 text-accent-dim hover:text-accent-secondary hover:border-copper/50'}`}
                                    onClick={(e) => handleToggleFavorite(e, featuredGuides.main.id, 'guides')}
                                >
                                    <span
                                        className="material-symbols-outlined text-[20px]"
                                        style={isFavorite('guides', featuredGuides.main.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                                    >
                                        favorite
                                    </span>
                                </button>

                                <div className="absolute bottom-0 left-0 z-20 p-8 md:p-12 w-full md:w-5/6 flex flex-col items-start">
                                    <div className="flex items-center gap-4 mb-6">
                                        <span className="px-3 py-1 rounded-[2px] border border-primary/40 bg-theme-surface/60 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-[0.25em] shadow-[inset_0_1px_3px_rgba(0,0,0,0.8)] flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[12px]">verified</span>
                                            {featuredGuides.main.category}
                                        </span>
                                        <span className="w-px h-3 bg-white/20"></span>
                                        <span className="text-accent-dim/80 text-xs font-medium tracking-wide flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-[14px] text-accent-secondary">schedule</span> {featuredGuides.main.readTime}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl md:text-5xl font-display font-medium text-warm-white mb-6 leading-[1.1] tracking-wide drop-shadow-lg group-hover:text-primary-hover transition-colors duration-500">
                                        {featuredGuides.main.title}
                                    </h3>
                                    <p className="text-accent-dim text-base md:text-lg font-light leading-relaxed mb-8 line-clamp-2 max-w-2xl border-l-2 border-primary/30 pl-4 opacity-90">
                                        {featuredGuides.main.description}
                                    </p>
                                    <a className="inline-flex items-center gap-3 border border-copper/60 text-accent-secondary px-6 py-2.5 rounded-[2px] text-xs font-bold uppercase tracking-[0.2em] hover:bg-copper hover:text-[#120b09] hover:border-copper transition-all duration-300 backdrop-blur-sm group/btn" href="#">
                                        Read Analysis
                                        <span className="material-symbols-outlined text-[18px] group-hover/btn:translate-x-1 transition-transform duration-300">arrow_right_alt</span>
                                    </a>
                                </div>
                            </article>

                            {/* Side Featured */}
                            <div className="lg:col-span-4 flex flex-col gap-6 h-full">
                                {featuredGuides.side.map((guide) => (
                                    <article key={guide.id} className="relative flex-1 rounded-2xl overflow-hidden group shadow-lg ring-1 ring-white/5 bg-theme-bg">
                                        <div className="absolute inset-0 w-full h-full overflow-hidden">
                                            <div
                                                className="w-full h-full bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 saturate-[0.85]"
                                                style={{ backgroundImage: `url("${guide.image}")` }}
                                            ></div>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#050302] via-[#050302]/40 to-transparent z-10"></div>

                                        <button
                                            className={`absolute top-4 right-4 z-30 size-8 flex items-center justify-center rounded-full bg-theme-surface/40 backdrop-blur-md border transition-all duration-300 ${isFavorite('guides', guide.id) ? 'text-red-500 border-red-500/50' : 'border-white/10 text-accent-dim hover:text-accent-secondary hover:border-copper/50'}`}
                                            onClick={(e) => handleToggleFavorite(e, guide.id, 'guides')}
                                        >
                                            <span
                                                className="material-symbols-outlined text-[16px]"
                                                style={isFavorite('guides', guide.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                                            >
                                                favorite
                                            </span>
                                        </button>

                                        <div className="absolute bottom-0 left-0 z-20 p-6 md:p-8 w-full flex flex-col items-start">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="px-2 py-0.5 rounded-[2px] border border-copper/40 bg-theme-surface/60 backdrop-blur-md text-accent-secondary text-[9px] font-bold uppercase tracking-[0.2em] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]">
                                                    {guide.category}
                                                </span>
                                                <span className="text-accent-dim/70 text-[10px] uppercase tracking-wider font-medium">{guide.readTime}</span>
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-display font-medium text-warm-white leading-snug group-hover:text-primary transition-colors mb-4 tracking-wide">
                                                {guide.title}
                                            </h3>
                                            <a className="inline-flex items-center gap-2 border border-copper/30 text-accent-secondary px-4 py-1.5 rounded-[2px] text-[10px] font-bold uppercase tracking-[0.15em] hover:bg-copper hover:text-surface-dark transition-all duration-300 backdrop-blur-sm" href="#">
                                                Read Guide
                                            </a>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Latest Insights Section */}
                    <section>
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-copper/20 pb-4">
                            <h2 className="text-2xl font-display font-bold text-warm-white">Latest Insights</h2>
                            <div className="flex items-center gap-2">
                                <button className="px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 hover:bg-primary hover:text-theme-bg transition-all">All</button>
                                <button className="px-4 py-1.5 rounded-full bg-transparent text-accent-dim text-xs font-medium border border-theme-border hover:border-accent-dim hover:text-warm-white transition-all">Strategy</button>
                                <button className="px-4 py-1.5 rounded-full bg-transparent text-accent-dim text-xs font-medium border border-theme-border hover:border-accent-dim hover:text-warm-white transition-all">News</button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                            {/* Main Content */}
                            <div className="lg:col-span-8 flex flex-col">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                    {latestInsights.map((article, idx) => (
                                        <article
                                            key={article.id}
                                            className={`group relative flex ${article.featured ? 'md:col-span-2 flex-col sm:flex-row' : 'flex-col'} bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-copper/30 transition-all duration-300 shadow-lg cursor-pointer`}
                                            onClick={() => article.externalLink && window.open(article.externalLink, '_blank')}
                                        >
                                            <div className={`${article.featured ? 'sm:w-2/5 h-64 sm:h-auto' : 'h-48'} overflow-hidden relative`}>
                                                <div
                                                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                    style={{ backgroundImage: `url("${article.image}")` }}
                                                ></div>
                                                <div className="absolute top-4 left-4">
                                                    <span className="bg-theme-surface/90 backdrop-blur-sm text-accent-secondary text-[10px] font-bold px-2.5 py-1 rounded-[2px] border border-copper/20 uppercase tracking-widest shadow-md">{article.categoryBadge}</span>
                                                </div>
                                                <button
                                                    className={`absolute top-4 right-4 z-20 size-8 flex items-center justify-center rounded-full bg-theme-surface/60 backdrop-blur-sm border shadow-lg transition-all duration-300 ${isFavorite('articles', article.id) ? 'text-red-500 border-red-500/50' : 'border-white/10 text-warm-white hover:text-accent-secondary hover:border-copper'}`}
                                                    onClick={(e) => handleToggleFavorite(e, article.id, 'articles')}
                                                >
                                                    <span
                                                        className="material-symbols-outlined text-[18px]"
                                                        style={isFavorite('articles', article.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                                                    >
                                                        favorite
                                                    </span>
                                                </button>
                                            </div>
                                            <div className={`p-6 ${article.featured ? 'sm:w-3/5' : ''} flex flex-col ${article.featured ? 'justify-center' : 'flex-1'} relative`}>
                                                <div className="flex items-center gap-3 mb-3">
                                                    <span className="text-accent-secondary text-xs font-medium italic">{article.category}</span>
                                                    <span className="w-px h-3 bg-theme-border"></span>
                                                    <span className="text-accent-dim text-xs flex items-center gap-1.5 font-medium">
                                                        <span className="material-symbols-outlined text-[14px]">schedule</span> {article.readTime}
                                                    </span>
                                                </div>
                                                <h3 className={`${article.featured ? 'text-2xl lg:text-3xl' : 'text-xl'} font-display font-medium text-warm-white mb-3 group-hover:text-primary transition-colors leading-tight`}>
                                                    {article.title}
                                                </h3>
                                                <p className="text-accent-dim text-sm font-light leading-relaxed line-clamp-2 mb-4 border-l border-copper/30 pl-3">
                                                    {article.description}
                                                </p>
                                                <div className="mt-auto pt-4 border-t border-theme-border/50 flex items-center gap-2">
                                                    <div
                                                        className="size-6 rounded-full bg-gray-700 bg-cover bg-center ring-1 ring-white/10"
                                                        style={{ backgroundImage: `url("${article.authorImage}")` }}
                                                    ></div>
                                                    <span className="text-xs text-accent-dim font-medium">{article.author}</span>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>

                                <button className="w-full py-4 border border-theme-border text-accent-dim hover:text-primary hover:border-primary/50 text-sm font-bold uppercase tracking-widest rounded-xl transition-all hover:bg-theme-surface-hover flex items-center justify-center gap-2">
                                    Load More Articles
                                </button>
                            </div>

                            {/* Trending Sidebar */}
                            <aside className="lg:col-span-4 pl-0 lg:pl-6 border-l-0 lg:border-l border-copper/10">
                                <div className="sticky top-24">
                                    <div className="flex items-center gap-2 mb-6 pb-2 border-b border-copper/20">
                                        <span className="material-symbols-outlined text-accent-secondary text-xl">trending_up</span>
                                        <h3 className="text-sm font-bold text-warm-white uppercase tracking-widest">Trending Now</h3>
                                    </div>

                                    <div className="flex flex-col">
                                        {trendingArticles.map((article, idx) => (
                                            <div key={article.id}>
                                                <div className="group flex gap-5 items-start relative pr-8 cursor-pointer py-2">
                                                    <div className="text-2xl font-display font-bold text-accent-secondary/60 group-hover:text-primary transition-colors">
                                                        {String(idx + 1).padStart(2, '0')}
                                                    </div>
                                                    <div>
                                                        <h4 className="text-warm-white font-medium font-display leading-snug mb-2 group-hover:text-primary transition-colors text-lg">
                                                            {article.title}
                                                        </h4>
                                                        <div className="flex items-center gap-3 text-[10px] text-accent-dim/60 uppercase tracking-wider font-semibold">
                                                            <span>{article.readTime}</span>
                                                            <span className="size-0.5 rounded-full bg-copper"></span>
                                                            <span>{article.date}</span>
                                                        </div>
                                                    </div>
                                                    <button
                                                        className={`absolute right-0 top-2 size-6 flex items-center justify-center transition-all duration-300 ${isFavorite('trending', article.id) ? 'text-red-500' : 'text-accent-dim/20 hover:text-accent-secondary'}`}
                                                        onClick={(e) => handleToggleFavorite(e, article.id, 'trending')}
                                                    >
                                                        <span
                                                            className="material-symbols-outlined text-[18px]"
                                                            style={isFavorite('trending', article.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                                                        >
                                                            favorite
                                                        </span>
                                                    </button>
                                                </div>
                                                {idx < trendingArticles.length - 1 && (
                                                    <div className="h-px w-full bg-gradient-to-r from-transparent via-copper/20 to-transparent my-4"></div>
                                                )}
                                            </div>
                                        ))}
                                    </div>

                                    {/* Quote Card */}
                                    <div className="mt-10 p-8 rounded-xl border border-primary/20 bg-theme-surface-hover text-center relative overflow-hidden">
                                        <div className="absolute top-0 right-0 size-20 bg-primary/5 rounded-full blur-xl -mr-5 -mt-5"></div>
                                        <div className="absolute bottom-0 left-0 size-16 bg-copper/5 rounded-full blur-xl -ml-5 -mb-5"></div>
                                        <span className="material-symbols-outlined text-accent-secondary/30 text-4xl mb-2 block mx-auto">format_quote</span>
                                        <p className="text-warm-white font-display italic text-lg mb-4 relative z-10">"Money is a terrible master but an excellent servant."</p>
                                        <div className="w-10 h-px bg-copper/40 mx-auto mb-3"></div>
                                        <span className="text-xs text-accent-secondary font-bold uppercase tracking-[0.2em] relative z-10">P.T. Barnum</span>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    </section>


                </div>
            </main>

            {/* Floating Favorites Bar */}
            {notification.show && ['guides', 'articles', 'trending'].includes(notification.type) && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] animate-fade-in-up">
                    <div className="bg-theme-surface border-2 border-red-500/50 rounded-full px-6 py-3 flex items-center gap-4 shadow-[0_10px_40px_rgba(0,0,0,0.6),0_0_20px_rgba(239,68,68,0.2)]">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center">
                                <span className="material-symbols-outlined text-red-500 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            </div>
                            <div>
                                <p className="text-warm-white text-sm font-bold">{totalGuideFavorites} {totalGuideFavorites === 1 ? 'Item' : 'Items'} Saved</p>
                                <p className="text-accent-dim text-[10px] uppercase tracking-wider">View your favorites</p>
                            </div>
                        </div>
                        <div className="h-8 w-px bg-red-500/30"></div>
                        <Link
                            to="/favorites"
                            className="px-5 py-2.5 rounded-full bg-red-500 text-theme-primary text-xs font-bold uppercase tracking-wider transition-all hover:bg-red-400 shadow-lg flex items-center gap-2"
                        >
                            View Favorites
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </Link>
                        <button
                            onClick={() => { clearFavorites('guides'); clearFavorites('articles'); clearFavorites('trending'); }}
                            className="size-8 rounded-full bg-transparent border border-white/10 text-theme-primary/40 hover:text-theme-primary hover:border-white/30 flex items-center justify-center transition-all"
                            title="Clear favorites"
                        >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

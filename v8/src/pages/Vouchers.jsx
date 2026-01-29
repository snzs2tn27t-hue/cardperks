import { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { toSlug, fromSlug } from '../utils/slugify';

import { categories, popularVouchers, allVouchers as staticAllVouchers } from '../data/vouchers';

const transformVoucher = (item, index) => {
    // Find the best rate from platforms
    let bestRate = 'View Offers';
    let bestCap = 'N/A';
    let bestColor = '#C9A962';

    if (item.platforms && item.platforms.length > 0) {
        // Sort platforms to find best discount (highest numeric value)
        const platformsWithNumericFee = item.platforms
            .map(p => {
                const feeStr = p.fee || '';
                const numericMatch = feeStr.match(/[\d.]+/);
                return {
                    ...p,
                    numericFee: numericMatch ? parseFloat(numericMatch[0]) : 0
                };
            })
            .sort((a, b) => b.numericFee - a.numericFee);

        const bestPlatform = platformsWithNumericFee[0];
        bestRate = bestPlatform.fee || 'View Offers';
        bestCap = bestPlatform.cap || 'N/A';
        bestColor = bestPlatform.color || '#C9A962';

        // Normalize platform data for consistent display
        item.platforms = item.platforms.map(p => ({
            ...p,
            name: p.name || 'Platform',
            fee: p.fee || 'N/A',
            cap: p.cap || 'N/A',
            type: p.type || 'Aggregator'
        }));
    }

    return {
        id: `api-${index}-${item.brand}`,
        name: item.brand,
        category: item.category || 'Shopping',
        rate: bestRate,
        cap: bestCap,
        value: item.expiry_date ? `${item.expiry_date} days validity` : 'No expiry',
        logo: item.logo || 'https://via.placeholder.com/100',
        description: item.description || `${item.brand} vouchers & offers`,
        accent: bestColor,
        platforms: item.platforms || []
    };
};

export default function Vouchers() {
    const { category: categoryParam } = useParams();
    const navigate = useNavigate();

    // Find category from URL param or use default
    const initialCategory = categoryParam
        ? categories.find(c => toSlug(c) === categoryParam) || 'All'
        : 'All';

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [sortBy, setSortBy] = useState('recommended');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [allVouchers, setAllVouchers] = useState(staticAllVouchers);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    // Count active filters
    const activeFilterCount = (selectedCategory !== 'All' ? 1 : 0) + (sortBy !== 'recommended' ? 1 : 0);

    // Carousel scroll functionality
    const popularCarouselRef = useRef(null);
    const scrollCarousel = (direction) => {
        if (popularCarouselRef.current) {
            const scrollAmount = 320; // Approx card width + gap
            popularCarouselRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const fetchVouchers = async () => {
            try {
                const response = await fetch('/api/vouchers/');
                if (!response.ok) throw new Error('Failed to fetch');
                const data = await response.json();
                if (Array.isArray(data)) {
                    const mappedVouchers = data.map(transformVoucher);
                    setAllVouchers(prev => [...mappedVouchers, ...prev]);
                }
            } catch (err) {
                console.error("Error fetching vouchers:", err);
            }
        };

        fetchVouchers();
    }, []);

    // Update URL when category changes
    const handleCategoryChange = (cat) => {
        setSelectedCategory(cat);
        if (cat === 'All') {
            navigate('/vouchers', { replace: true });
        } else {
            navigate(`/vouchers/${toSlug(cat)}`, { replace: true });
        }
    };

    // Filter vouchers based on selected category
    const filteredVouchers = selectedCategory === 'All'
        ? allVouchers
        : allVouchers.filter(v =>
            v.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
            selectedCategory.toLowerCase().includes(v.category.split(' ')[0].toLowerCase())
        );

    const [selectedVoucher, setSelectedVoucher] = useState(null);
    const { isFavorite, toggleFavorite, getFavoriteCount, clearFavorites, getFavoriteIds, notification } = useFavorites();

    const handleVoucherClick = (voucher) => {
        setSelectedVoucher(voucher);
    };

    const closeVoucherModal = () => {
        setSelectedVoucher(null);
    };

    const handleToggleFavorite = (e, voucherId) => {
        e.stopPropagation();
        toggleFavorite('vouchers', voucherId);
    };

    return (
        <div className="flex flex-col h-full overflow-hidden relative">
            <div className="flex flex-1 overflow-hidden">
                {/* Mobile Filter Overlay */}
                {mobileFiltersOpen && (
                    <div
                        className="fixed inset-0 bg-black/60 z-40 md:hidden"
                        onClick={() => setMobileFiltersOpen(false)}
                    />
                )}

                {/* Sidebar - Hidden on mobile, slides in when open */}
                <aside className={`fixed md:relative inset-y-0 left-0 w-64 flex-shrink-0 flex flex-col bg-theme-bg border-r border-primary/20 z-50 overflow-y-auto hide-scrollbar transform transition-transform duration-300 ease-in-out ${mobileFiltersOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                    {/* Mobile Close Button */}
                    <button
                        onClick={() => setMobileFiltersOpen(false)}
                        className="md:hidden absolute top-4 right-4 size-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
                    >
                        <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>

                    {/* Header */}
                    <div className="p-4 border-b border-primary/10">
                        <div className="flex items-center justify-between">
                            <h3 className="text-accent font-serif font-bold text-base">Filters</h3>
                            <button
                                className="text-[10px] text-accent-secondary-500 hover:text-accent-secondary font-medium uppercase tracking-wider flex items-center gap-1 transition-colors"
                                onClick={() => {
                                    handleCategoryChange('All');
                                    setSortBy('recommended');
                                }}
                            >
                                <span className="material-symbols-outlined text-xs">restart_alt</span>
                                Reset
                            </button>
                        </div>
                    </div>

                    <div className="p-4 flex flex-col gap-5">
                        {/* Categories Section */}
                        <div>
                            <h4 className="text-theme-muted text-[10px] font-bold uppercase tracking-widest mb-2.5">Category</h4>
                            <div className="flex flex-wrap gap-1.5">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => handleCategoryChange(cat)}
                                        className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${selectedCategory === cat
                                            ? 'bg-primary/20 border border-primary text-theme-primary'
                                            : 'bg-theme-surface/50 border border-primary/10 text-theme-secondary hover:bg-primary/5 hover:border-primary/20'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Sort By Section */}
                        <div className="border-t border-primary/10 pt-4">
                            <h4 className="text-theme-muted text-[10px] font-bold uppercase tracking-widest mb-2.5">Sort By</h4>
                            <div className="flex flex-col gap-0.5">
                                {[
                                    { value: 'recommended', label: 'Recommended' },
                                    { value: 'highest-roi', label: 'Best Discount' },
                                    { value: 'expires-soon', label: 'Ending Soon' }
                                ].map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => setSortBy(option.value)}
                                        className={`flex items-center justify-between px-3 py-2 rounded-md text-sm transition-all ${sortBy === option.value
                                            ? 'bg-primary/10 text-theme-primary font-medium'
                                            : 'text-theme-secondary hover:bg-theme-surface/50'
                                            }`}
                                    >
                                        {option.label}
                                        {sortBy === option.value && (
                                            <span className="material-symbols-outlined text-primary text-sm">check</span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Active Filters Summary */}
                        {(selectedCategory !== 'All' || sortBy !== 'recommended') && (
                            <div className="border-t border-primary/10 pt-4">
                                <p className="text-[10px] text-theme-muted uppercase tracking-wider mb-2">Active Filters</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {selectedCategory !== 'All' && (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary/10 border border-primary/30 text-[10px] text-theme-primary font-medium">
                                            {selectedCategory}
                                            <button onClick={() => handleCategoryChange('All')} className="hover:text-accent-secondary">
                                                <span className="material-symbols-outlined text-[10px]">close</span>
                                            </button>
                                        </span>
                                    )}
                                    {sortBy !== 'recommended' && (
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-primary/10 border border-primary/30 text-[10px] text-theme-primary font-medium">
                                            {sortBy === 'highest-roi' ? 'Best Discount' : 'Ending Soon'}
                                            <button onClick={() => setSortBy('recommended')} className="hover:text-accent-secondary">
                                                <span className="material-symbols-outlined text-[10px]">close</span>
                                            </button>
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer with count */}
                    <div className="mt-auto p-4 border-t border-primary/10 bg-theme-surface/30">
                        <p className="text-xs text-theme-muted text-center">
                            <span className="text-accent font-semibold">{filteredVouchers.length}</span> vouchers found
                        </p>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-gradient-to-br from-theme-bg to-[#0f0502]">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>

                    <div className="flex-1 overflow-y-auto hide-scrollbar p-8 pb-20">
                        <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
                            {/* Header */}
                            <div className="flex flex-col gap-6">
                                <div className="flex flex-wrap items-end justify-between gap-4">
                                    <div>
                                        <h2 className="text-4xl font-serif text-warm-white mb-2">Exclusive Vouchers</h2>
                                        <p className="text-warm-gray font-light">Negotiated rates for premium cardholders. Maximize your <span className="text-primary font-medium">Reward ROI</span>.</p>
                                    </div>

                                    {/* Mobile Filter Button - visible only on mobile */}
                                    <button
                                        onClick={() => setMobileFiltersOpen(true)}
                                        className={`md:hidden h-11 px-5 rounded-lg border ${activeFilterCount > 0 ? 'border-primary bg-primary/10' : 'border-white/10 bg-theme-surface'} flex items-center gap-2 text-sm font-medium transition-all shadow-lg`}
                                    >
                                        <span className="material-symbols-outlined text-primary text-[20px]">tune</span>
                                        <span className="text-white">Filters</span>
                                        {activeFilterCount > 0 && (
                                            <span className="bg-primary text-theme-bg text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                                                {activeFilterCount}
                                            </span>
                                        )}
                                    </button>

                                    {/* Rate Ticker */}
                                    <div className="flex items-center gap-4 bg-theme-surface border border-primary/20 rounded-lg p-2 pr-4 shadow-lg shadow-black/30">
                                        <div className="bg-primary/10 rounded px-2 py-1">
                                            <span className="material-symbols-outlined text-primary text-sm">monitoring</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-accent-dim uppercase tracking-wide">Gold (24k)</span>
                                            <span className="text-xs font-bold text-accent">₹7,200/g <span className="text-green-500 ml-1">+0.4%</span></span>
                                        </div>
                                        <div className="w-px h-6 bg-white/10 mx-2"></div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] text-accent-dim uppercase tracking-wide">USD Buy</span>
                                            <span className="text-xs font-bold text-theme-primary">₹83.50 <span className="text-red-400 ml-1">-0.05%</span></span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Popular Vouchers */}
                            <section className="flex flex-col gap-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-serif text-warm-white flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-sm">hotel_class</span>
                                        Popular Vouchers
                                    </h3>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => scrollCarousel('left')}
                                            className="p-1 rounded hover:bg-theme-surface-hover border border-transparent hover:border-primary/20 text-warm-white transition-all active:scale-95"
                                        >
                                            <span className="material-symbols-outlined">chevron_left</span>
                                        </button>
                                        <button
                                            onClick={() => scrollCarousel('right')}
                                            className="p-1 rounded hover:bg-theme-surface-hover border border-transparent hover:border-primary/20 text-warm-white transition-all active:scale-95"
                                        >
                                            <span className="material-symbols-outlined">chevron_right</span>
                                        </button>
                                    </div>
                                </div>

                                <div
                                    ref={popularCarouselRef}
                                    className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar snap-x snap-mandatory"
                                >
                                    {popularVouchers.map((voucher) => (
                                        <div key={voucher.id} onClick={() => handleVoucherClick(voucher)} className="relative group bg-theme-surface rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 shadow-xl hover:shadow-primary/10 cursor-pointer min-w-[300px] md:min-w-[340px] flex-shrink-0 snap-start">
                                            <div className="absolute inset-0 bg-gradient-to-t from-theme-bg via-theme-bg/50 to-transparent z-10"></div>
                                            <div
                                                className="h-48 w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                                style={{ backgroundImage: `url("${voucher.image}")` }}
                                            ></div>
                                            <div className="absolute bottom-0 left-0 w-full p-5 z-20 flex flex-col gap-2">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 flex items-center gap-1 ${voucher.badgeType === 'timer' ? 'text-primary' :
                                                            voucher.badgeType === 'cashback' ? 'text-green-400' : 'text-primary'
                                                            }`}>
                                                            {voucher.badgeType === 'timer' && <span className="material-symbols-outlined text-[10px]">timer</span>}
                                                            {voucher.badge}
                                                        </p>
                                                        <h4 className="text-xl font-serif text-warm-white">{voucher.name}</h4>
                                                    </div>
                                                    <span className={`text-xs font-bold px-2 py-1 rounded shadow-lg shadow-black/40 ${voucher.badgeType === 'timer'
                                                        ? 'bg-primary text-theme-bg'
                                                        : 'bg-white/10 backdrop-blur text-accent border border-accent-dim/30'
                                                        }`}>
                                                        {voucher.discount}
                                                    </span>
                                                </div>
                                                <p className="text-sm text-warm-gray">{voucher.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* All Offers Header */}
                            <div className="flex items-center justify-between border-b border-primary/10 pb-4">
                                <h3 className="text-lg font-serif text-warm-white">All Offers</h3>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs text-accent-dim uppercase tracking-wider font-medium">View:</span>
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`transition-colors ${viewMode === 'grid' ? 'text-primary' : 'text-accent-dim'} hover:text-theme-primary`}
                                        >
                                            <span className="material-symbols-outlined">grid_view</span>
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`transition-colors ${viewMode === 'list' ? 'text-primary' : 'text-accent-dim'} hover:text-theme-primary`}
                                        >
                                            <span className="material-symbols-outlined">view_list</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Voucher Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {filteredVouchers.map((voucher) => (
                                    <div key={voucher.id} onClick={() => handleVoucherClick(voucher)} className="bg-theme-surface rounded-xl p-5 border border-white/5 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.4)] group flex flex-col gap-4 relative overflow-hidden cursor-pointer">
                                        <div className="absolute top-0 right-0 p-5 z-10">
                                            <button
                                                className={`transition-colors ${isFavorite('vouchers', voucher.id) ? 'text-red-500' : 'text-accent-dim hover:text-primary'}`}
                                                onClick={(e) => handleToggleFavorite(e, voucher.id)}
                                            >
                                                <span
                                                    className="material-symbols-outlined"
                                                    style={isFavorite('vouchers', voucher.id) ? { fontVariationSettings: "'FILL' 1" } : {}}
                                                >
                                                    favorite
                                                </span>
                                            </button>
                                        </div>

                                        <div className="bg-white rounded-lg p-2 size-12 flex items-center justify-center shadow-lg">
                                            <img className="w-full h-auto opacity-90" src={voucher.logo} alt={voucher.name} />
                                        </div>

                                        <div>
                                            <h4 className="text-accent font-semibold text-lg">{voucher.name}</h4>
                                            <p className="text-warm-gray text-xs mt-1">{voucher.category}</p>
                                        </div>

                                        <div className="py-3 border-t border-dashed border-primary/20">
                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <p className="text-[10px] uppercase text-accent-dim/70 font-bold">Effective Rate</p>
                                                    <p className="text-2xl font-bold text-primary">{voucher.rate}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] uppercase text-accent-dim/70 font-bold">Value</p>
                                                    <p className="text-sm font-medium text-warm-white">{voucher.value}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <button className="w-full py-2 rounded-lg bg-theme-surface border border-primary/30 text-primary font-bold text-sm hover:bg-primary hover:text-theme-bg transition-all shadow-[0_4px_10px_rgba(0,0,0,0.2)]">
                                            Buy Voucher
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Load More */}
                            <div className="flex justify-center mt-6">
                                <button className="text-warm-gray hover:text-primary flex items-center gap-2 text-sm font-medium group transition-colors">
                                    Load More Vouchers
                                    <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">expand_more</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Premium Voucher Modal */}
            {selectedVoucher && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-sm"
                    onClick={closeVoucherModal}
                >
                    <div
                        className="relative w-full max-w-5xl bg-theme-bg rounded-2xl shadow-2xl border border-theme-border flex flex-col md:flex-row overflow-hidden max-h-[90vh]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeVoucherModal}
                            className="absolute top-4 right-4 z-30 size-10 rounded-full bg-theme-surface hover:bg-theme-surface text-theme-secondary hover:text-theme-primary transition-all border border-theme-border flex items-center justify-center"
                        >
                            <span className="material-symbols-outlined text-xl">close</span>
                        </button>

                        {/* Left Panel - Brand Image */}
                        <div className="w-full md:w-[38%] bg-theme-surface p-6 md:p-8 flex flex-col justify-center items-center border-r border-theme-border">
                            {/* Image Container */}
                            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-6 group border border-theme-border shadow-lg">
                                {/* Corner Badge */}
                                <div className="absolute top-3 left-3 z-20 bg-white text-theme-primary px-3 py-1 rounded shadow-md">
                                    <span className="font-bold text-[10px] tracking-wider uppercase">{selectedVoucher.name?.split(' ')[0] || 'Brand'}</span>
                                </div>

                                {selectedVoucher.image ? (
                                    <div
                                        className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                        style={{ backgroundImage: `url('${selectedVoucher.image}')` }}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-theme-surface flex items-center justify-center p-6">
                                        <img src={selectedVoucher.logo} alt={selectedVoucher.name} className="w-2/3 h-auto object-contain" />
                                    </div>
                                )}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-theme-surface to-transparent" />
                            </div>

                            {/* Brand Info */}
                            <div className="text-center space-y-2 w-full">
                                <h2 className="text-2xl md:text-3xl font-serif font-bold text-accent uppercase tracking-wide">{selectedVoucher.name}</h2>
                                <p className="text-xs text-accent-secondary-500 font-medium uppercase tracking-widest">{selectedVoucher.description}</p>
                            </div>
                        </div>

                        {/* Right Panel - Offers */}
                        <div className="w-full md:w-[62%] flex flex-col bg-theme-bg">
                            {/* Header */}
                            <div className="px-5 py-4 border-b border-theme-border">
                                <div className="flex items-start justify-between pr-10">
                                    <div>
                                        <h3 className="text-lg font-serif font-bold text-theme-primary">Available Offers</h3>
                                        <p className="text-[11px] text-theme-muted mt-0.5">Compare real-time rewards across platforms</p>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-[10px] text-theme-muted bg-theme-surface px-2.5 py-1 rounded border border-theme-border">
                                        <span className="material-symbols-outlined text-xs">schedule</span>
                                        Updated today
                                    </div>
                                </div>
                            </div>

                            {/* Offers List */}
                            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                                {/* Best Rate - Featured (first platform or fallback) */}
                                {(() => {
                                    const bestPlatform = selectedVoucher.platforms?.[0] || {
                                        name: 'iShop',
                                        fee: selectedVoucher.rate || selectedVoucher.discount || '~5%',
                                        cap: selectedVoucher.cap || 'No Cap',
                                        type: 'Recommended'
                                    };
                                    return (
                                        <div className="relative">
                                            <div className="absolute -top-2 left-4 z-10 bg-accent text-theme-primary text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider shadow-sm">
                                                <span className="material-symbols-outlined text-[10px]">verified</span>
                                                Best Rate
                                            </div>
                                            <div className="bg-theme-surface border-2 border-accent-secondary/50 rounded-xl p-4 cursor-pointer" onClick={() => bestPlatform.link && window.open(bestPlatform.link, '_blank')}>
                                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                                    <div className="flex items-center gap-3 w-full sm:w-[30%] sm:border-r sm:border-theme-border sm:pr-4">
                                                        <div className="size-10 rounded-lg bg-accent-secondary/20 flex items-center justify-center text-accent-secondary border border-accent-secondary/30 shrink-0">
                                                            <span className="material-symbols-outlined text-lg">storefront</span>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h4 className="text-theme-primary font-semibold text-sm truncate">{bestPlatform.name}</h4>
                                                            <p className="text-[9px] text-accent-secondary-500 uppercase tracking-wider font-medium">{bestPlatform.type || 'Recommended'}</p>
                                                        </div>
                                                        <span className="material-symbols-outlined text-sm text-theme-muted hover:text-theme-secondary cursor-help hidden sm:block">info</span>
                                                    </div>
                                                    <div className="flex items-center gap-6 w-full sm:w-[70%]">
                                                        <div className="w-28">
                                                            <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Savings</p>
                                                            <p className="text-lg font-bold text-accent leading-tight">{bestPlatform.fee}</p>
                                                        </div>
                                                        <div className="w-24">
                                                            <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Cap/Mo</p>
                                                            <p className="text-sm font-semibold text-theme-primary leading-tight">{bestPlatform.cap}</p>
                                                        </div>
                                                        <div className="flex-1"></div>
                                                        <button className="h-9 px-5 rounded-lg bg-accent-secondary hover:bg-accent text-theme-primary font-bold text-[11px] uppercase tracking-wider flex items-center gap-2 transition-all shadow-md shrink-0">
                                                            Buy Now
                                                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}

                                {/* Other Platforms - Dynamic from API or Fallback */}
                                {selectedVoucher.platforms && selectedVoucher.platforms.length > 1 ? (
                                    selectedVoucher.platforms.slice(1).map((platform, idx) => (
                                        <div key={idx} className="bg-theme-surface border border-theme-border rounded-xl p-4 hover:border-accent-secondary/50 transition-all group cursor-pointer" onClick={() => platform.link && window.open(platform.link, '_blank')}>
                                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                                <div className="flex items-center gap-3 w-full sm:w-[30%] sm:border-r sm:border-theme-border sm:pr-4">
                                                    <div className="size-10 rounded-lg bg-theme-surface flex items-center justify-center text-accent-secondary-500 border border-theme-border shrink-0">
                                                        <span className="material-symbols-outlined text-lg">card_giftcard</span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-theme-primary font-medium text-sm truncate">{platform.name}</h4>
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider">{platform.type || 'Aggregator'}</p>
                                                    </div>
                                                    <span className="material-symbols-outlined text-sm text-theme-muted hover:text-theme-secondary cursor-help opacity-50 group-hover:opacity-100 hidden sm:block">info</span>
                                                </div>
                                                <div className="flex items-center gap-6 w-full sm:w-[70%]">
                                                    <div className="w-28">
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Savings</p>
                                                        <p className="text-base font-bold text-accent leading-tight">{platform.fee}</p>
                                                    </div>
                                                    <div className="w-24">
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Cap/Mo</p>
                                                        <p className="text-sm font-medium text-theme-secondary leading-tight">{platform.cap}</p>
                                                    </div>
                                                    <div className="flex-1"></div>
                                                    <div className="size-9 flex items-center justify-center text-accent-secondary-500 border border-theme-border rounded-lg hover:bg-accent-secondary/10 hover:border-accent-secondary/50 transition-all shrink-0 group-hover:border-accent-secondary/50">
                                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : !selectedVoucher.platforms?.length ? (
                                    // Fallback platforms when no API data
                                    [
                                        { name: 'SaveSage', type: 'Aggregator', icon: 'card_giftcard', savings: 'Discount ~1.8%', cap: 'Check App' },
                                        { name: 'Gyftr', type: 'Aggregator', icon: 'card_giftcard', savings: 'None', cap: 'N/A' },
                                        { name: 'Maximize', type: 'Aggregator', icon: 'trending_up', savings: '1.75% OFF', cap: 'No Cap' }
                                    ].map((platform, idx) => (
                                        <div key={idx} className="bg-theme-surface border border-theme-border rounded-xl p-4 hover:border-accent-secondary/50 transition-all group cursor-pointer">
                                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                                <div className="flex items-center gap-3 w-full sm:w-[30%] sm:border-r sm:border-theme-border sm:pr-4">
                                                    <div className="size-10 rounded-lg bg-theme-surface flex items-center justify-center text-accent-secondary-500 border border-theme-border shrink-0">
                                                        <span className="material-symbols-outlined text-lg">{platform.icon}</span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-theme-primary font-medium text-sm truncate">{platform.name}</h4>
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider">{platform.type}</p>
                                                    </div>
                                                    <span className="material-symbols-outlined text-sm text-theme-muted hover:text-theme-secondary cursor-help opacity-50 group-hover:opacity-100 hidden sm:block">info</span>
                                                </div>
                                                <div className="flex items-center gap-6 w-full sm:w-[70%]">
                                                    <div className="w-28">
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Savings</p>
                                                        <p className="text-base font-bold text-accent leading-tight">{platform.savings}</p>
                                                    </div>
                                                    <div className="w-24">
                                                        <p className="text-[9px] text-theme-muted uppercase tracking-wider font-medium">Cap/Mo</p>
                                                        <p className="text-sm font-medium text-theme-secondary leading-tight">{platform.cap}</p>
                                                    </div>
                                                    <div className="flex-1"></div>
                                                    <div className="size-9 flex items-center justify-center text-accent-secondary-500 border border-theme-border rounded-lg hover:bg-accent-secondary/10 hover:border-accent-secondary/50 transition-all shrink-0 group-hover:border-accent-secondary/50">
                                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : null}
                            </div>

                            {/* Footer */}
                            <div className="px-4 py-3 border-t border-theme-border bg-theme-surface/50">
                                <p className="text-[10px] text-theme-muted text-center">
                                    Offers are real-time and subject to card eligibility. <a className="text-accent-secondary-500 hover:text-accent-secondary cursor-pointer">View T&C</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Floating Favorites Bar */}
            {notification.show && notification.type === 'vouchers' && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] animate-fade-in-up">
                    <div className="bg-theme-surface border-2 border-primary rounded-full px-6 py-3 flex items-center gap-4 shadow-card-glow">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center">
                                <span className="material-symbols-outlined text-red-500 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                            </div>
                            <div>
                                <p className="text-warm-white text-sm font-bold">{getFavoriteCount('vouchers')} {getFavoriteCount('vouchers') === 1 ? 'Voucher' : 'Vouchers'} Saved</p>
                                <p className="text-warm-gray text-[10px] uppercase tracking-wider">View your favorites</p>
                            </div>
                        </div>
                        <div className="h-8 w-px bg-primary/30"></div>
                        <Link
                            to="/favorites"
                            className="px-5 py-2.5 rounded-full bg-primary text-theme-bg text-xs font-bold uppercase tracking-wider transition-all hover:bg-primary-hover shadow-glow-copper flex items-center gap-2"
                        >
                            View Favorites
                            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </Link>
                        <button
                            onClick={() => clearFavorites('vouchers')}
                            className="size-8 rounded-full bg-transparent border border-white/10 text-theme-primary/40 hover:text-theme-primary hover:border-white/30 flex items-center justify-center transition-all"
                            title="Clear favorites"
                        >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                    </div>
                </div>
            )}
        </div >
    );
}

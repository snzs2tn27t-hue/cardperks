import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-theme-border bg-theme-surface py-16 text-center">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="mb-10 flex flex-col items-center justify-center gap-4">
                    <span className="material-symbols-outlined text-accent text-5xl">diamond</span>
                    <span className="font-serif text-2xl font-bold text-theme-primary tracking-wide">
                        Voucher<span className="text-accent">Tracker</span>
                    </span>
                </div>
                <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-10">
                    <p className="text-theme-secondary font-medium">
                        Premium Financial Tracking & Analytics
                    </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left mb-12 w-full max-w-4xl mx-auto">
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-theme-primary mb-1">Tools</h4>
                        <Link to="/tools/effective-price" className="text-sm text-theme-secondary hover:text-accent transition-colors">Effective Price</Link>
                        <Link to="/tools/points-transfer" className="text-sm text-theme-secondary hover:text-accent transition-colors">Points Transfer</Link>
                        <Link to="/tools/mcc" className="text-sm text-theme-secondary hover:text-accent transition-colors">MCC Finder</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-theme-primary mb-1">Track</h4>
                        <Link to="/tools/milestones" className="text-sm text-theme-secondary hover:text-accent transition-colors">Milestones</Link>
                        <Link to="/tools/swipe" className="text-sm text-theme-secondary hover:text-accent transition-colors">Where to Swipe</Link>
                        <Link to="/tools/lounge" className="text-sm text-theme-secondary hover:text-accent transition-colors">Lounge Access</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-theme-primary mb-1">Compare</h4>
                        <Link to="/compare" className="text-sm text-theme-secondary hover:text-accent transition-colors">Compare Cards</Link>
                        <Link to="/compare-banks" className="text-sm text-theme-secondary hover:text-accent transition-colors">Compare Banks</Link>
                        <Link to="/guides" className="text-sm text-theme-secondary hover:text-accent transition-colors">Guides & Insights</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-theme-primary mb-1">Legal</h4>
                        <Link to="/privacy" className="text-sm text-theme-secondary hover:text-accent transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="text-sm text-theme-secondary hover:text-accent transition-colors">Terms of Service</Link>
                        <Link to="/contact" className="text-sm text-theme-secondary hover:text-accent transition-colors">Contact Support</Link>
                    </div>
                </div>
                <div className="flex justify-center gap-6">
                    <a
                        className="text-theme-muted transition-colors hover:text-accent p-2 rounded-full hover:bg-theme-surface"
                        href="https://vouchertracker.in"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span className="material-symbols-outlined">public</span>
                    </a>
                    <a
                        className="text-theme-muted transition-colors hover:text-accent p-2 rounded-full hover:bg-theme-surface"
                        href="mailto:support@vouchertracker.in"
                    >
                        <span className="material-symbols-outlined">mail</span>
                    </a>
                </div>
                <p className="mt-8 text-xs text-theme-muted">© 2024 CardPerks. Premium Financial Dashboard.</p>
            </div>
        </footer>
    );
}

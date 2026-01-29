import { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'info') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);

        // Auto-dismiss after 4 seconds
        setTimeout(() => {
            setToasts(prev => prev.filter(toast => toast.id !== id));
        }, 4000);
    }, []);

    const dismissToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    const getToastStyles = (type) => {
        const base = 'border-l-4 ';
        switch (type) {
            case 'success':
                return base + 'bg-green-900/90 border-green-500 text-green-100';
            case 'error':
                return base + 'bg-red-900/90 border-red-500 text-red-100';
            case 'warning':
                return base + 'bg-amber-900/90 border-amber-500 text-amber-100';
            case 'info':
            default:
                return base + 'bg-blue-900/90 border-blue-500 text-blue-100';
        }
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success': return 'check_circle';
            case 'error': return 'error';
            case 'warning': return 'warning';
            case 'info':
            default: return 'info';
        }
    };

    return (
        <ToastContext.Provider value={{ showToast, dismissToast }}>
            {children}
            {/* Toast Container */}
            <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        className={`${getToastStyles(toast.type)} pointer-events-auto px-4 py-3 rounded-lg shadow-xl backdrop-blur-md flex items-center gap-3 min-w-[280px] max-w-[400px] animate-slide-in-right`}
                    >
                        <span className="material-symbols-outlined text-[20px]">{getIcon(toast.type)}</span>
                        <p className="flex-1 text-sm font-medium">{toast.message}</p>
                        <button
                            onClick={() => dismissToast(toast.id)}
                            className="text-white/60 hover:text-white transition-colors"
                        >
                            <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

import { createContext, useContext, useState, useEffect } from 'react';

const PreferencesContext = createContext(undefined);

const defaultPreferences = {
    // View preferences
    defaultViewMode: 'grid', // 'grid' | 'list'
    cardsPerRow: 3, // 2 | 3 | 4

    // Sorting preferences
    defaultCardSort: 'recommended', // 'recommended' | 'annual_fee' | 'reward_rate' | 'name'
    defaultVoucherSort: 'popular', // 'popular' | 'discount' | 'name'

    // Display preferences
    showQuickActions: true,
    showRewardRates: true,
    showAnnualFees: true,
    compactCards: false,

    // Notification preferences
    showToasts: true,
    autoHideToasts: true,
};

export function PreferencesProvider({ children }) {
    const [preferences, setPreferences] = useState(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('cardperks-preferences');
            if (saved) {
                try {
                    return { ...defaultPreferences, ...JSON.parse(saved) };
                } catch (e) {
                    console.error('Failed to parse preferences:', e);
                }
            }
        }
        return defaultPreferences;
    });

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem('cardperks-preferences', JSON.stringify(preferences));
    }, [preferences]);

    const updatePreference = (key, value) => {
        setPreferences(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    const resetPreferences = () => {
        setPreferences(defaultPreferences);
    };

    const value = {
        preferences,
        updatePreference,
        resetPreferences,
    };

    return (
        <PreferencesContext.Provider value={value}>
            {children}
        </PreferencesContext.Provider>
    );
}

export function usePreferences() {
    const context = useContext(PreferencesContext);
    if (context === undefined) {
        throw new Error('usePreferences must be used within a PreferencesProvider');
    }
    return context;
}

export { defaultPreferences };

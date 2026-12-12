import { useContext } from 'react';

import { NSUIContext } from './NSUIContext';

export function useNSUI() {
    const context = useContext(NSUIContext);

    if (!context) {
        throw new Error('useNSUI must be used within a NSUIProvider');
    }
    
    return context;
}
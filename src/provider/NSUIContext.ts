import { createContext, type ReactNode } from 'react'

import type { Radius } from '@/types/radius'

export interface NSUIContextProps {
  children: ReactNode
}

export interface NSUIContextValue {
  application?: {
    /**
     * The default border radius to be applied to components within the application.
     * This can be one of the following values: 'none', 'sm', 'md', 'lg', 'xl', or 'full'.
     */
    radius?: Radius
    /**
     * Indicates whether color transitions should be applied to components within the application.
     */
    transitionColor?: boolean
  }
}

export const NSUIContext = createContext<NSUIContextValue | null>(null)

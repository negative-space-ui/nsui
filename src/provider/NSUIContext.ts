import { createContext, type ReactNode } from 'react'

import type { Radius } from '@/types/radius'
import type { ButtonVariants } from '@/ui/action/button/Button.styles'
import type { InputVariants } from '@/ui/data-entry/input/Input.styles'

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
  components?: {
    button?: {
      defaultVariant?: ButtonVariants
    }
    input?: {
      defaultVariant?: InputVariants
    }
    link?: {
      defaultUnderline?: boolean
    }
    modal?: {
      defaultAnimations?: {
        fade?: boolean
        scale?: boolean
      }
    }
    popover?: {
      defaultAnimations?: {
        fade?: boolean
        scale?: boolean
      }
    }
    tooltip?: {
      defaultAnimations?: {
        fade?: boolean
        scale?: boolean
      }
    }
  }
}

export const NSUIContext = createContext<NSUIContextValue | null>(null)

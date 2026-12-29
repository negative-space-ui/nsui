import { createContext, type ReactNode } from 'react'

import type { Radius } from '@/types/radius'
import type { ButtonVariants } from '@/ui/action/button/Button.styles'
import type { CheckmarkAnimations } from '@/ui/data-display/checkmark/Checkmark.styles'
import type { ModalAnimations } from '@/ui/data-display/modal/Modal.styles'
import type { PopoverAnimations } from '@/ui/data-display/popover/Popover.styles'
import type { TooltipAnimations } from '@/ui/data-display/tooltip/Tooltip.styles'
import type { InputVariants } from '@/ui/data-entry/input/Input.styles'
import type { RadioAnimations } from '@/ui/data-entry/radio/Radio.styles'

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
    checkmark?: {
      defaultAnimations?: CheckmarkAnimations[]
    }
    input?: {
      defaultVariant?: InputVariants
    }
    link?: {
      defaultUnderline?: boolean
    }
    modal?: {
      defaultAnimations?: ModalAnimations[]
    }
    popover?: {
      defaultAnimations?: PopoverAnimations[]
    }
    radio?: {
      defaultAnimations?: RadioAnimations[]
    }
    tooltip?: {
      defaultAnimations?: TooltipAnimations[]
    }
  }
}

export const NSUIContext = createContext<NSUIContextValue | null>(null)

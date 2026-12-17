import { forwardRef } from 'react'
import { Dialog as AriaDialog, type DialogProps as AriaDialogProps } from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { dialogStyles } from './Dialog.styles'

export interface DialogProps extends AriaDialogProps {
  transitionColor?: boolean
}

export const Dialog = forwardRef<HTMLDivElement, DialogProps>(
  ({ className = null, transitionColor, ...props }, ref) => {
    const { application } = useNSUI()

    const resolvedTransitionColor = transitionColor ?? application?.transitionColor

    return (
      <AriaDialog
        {...props}
        ref={ref}
        className={cn(dialogStyles({ transitionColor: resolvedTransitionColor }), className)}
      />
    )
  }
)

Dialog.displayName = 'Dialog'

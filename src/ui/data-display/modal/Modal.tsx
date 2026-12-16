import { type CSSProperties, forwardRef } from 'react'
import {
  Modal as AriaModal,
  ModalOverlay as AriaModalOverlay,
  type ModalOverlayProps as AriaModalProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { modalOverlayStyles, modalStyles } from './Modal.styles'

export interface ModalProps extends Omit<AriaModalProps, 'className' | 'style'> {
  /**
   * Class names for each slot of the modal.
   */
  classNames?: {
    root?: string
    overlay?: string
  }
  /**
   * Inline styles for each slot of the modal.
   */
  styles?: {
    root?: CSSProperties
    overlay?: CSSProperties
  }
  /**
   * Whether to show the overlay (backdrop) behind the modal.
   * @default true
   */
  showOverlay?: boolean
  /**
   * The border radius of the modal.
   */
  radius?: Radius
  /**
   * Whether to apply a transition to color-related properties.
   */
  transitionColor?: boolean
  /**
   * The animation settings for the modal.
   */
  animation?: {
    scale?: boolean
    fade?: boolean
  }
}

export const Modal = forwardRef<HTMLDivElement, ModalProps>((props, ref) => {
  const {
    classNames,
    styles,
    radius,
    transitionColor,
    animation,
    children,
    showOverlay = true,
    ...rest
  } = props
  const { application, components } = useNSUI()

  const resolvedRadius = radius ?? application?.radius

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  const resolvedAnimationScale = animation?.scale ?? components?.modal?.defaultAnimations?.scale
  const resolvedAnimationFade = animation?.fade ?? components?.modal?.defaultAnimations?.fade

  return (
    <AriaModalOverlay
      {...rest}
      className={cn(modalOverlayStyles({ showOverlay }), classNames?.overlay)}
      style={styles?.overlay}
    >
      <AriaModal
        ref={ref}
        className={cn(
          modalStyles({
            radius: resolvedRadius,
            transitionColor: resolvedTransitionColor,
            animationScale: resolvedAnimationScale,
            animationFade: resolvedAnimationFade
          }),
          classNames?.root
        )}
        style={styles?.root}
      >
        {children}
      </AriaModal>
    </AriaModalOverlay>
  )
})

Modal.displayName = 'Modal'

import { Check, type LucideProps } from 'lucide-react'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

import { type CheckmarkAnimations, checkmarkStyles } from './Checkmark.styles'

export interface CheckmarkProps extends LucideProps {
  /**
   * The animations to apply to the checkmark.
   */
  animations?: CheckmarkAnimations[]
  /**
   * Whether the checkmark is selected.
   * @selector [data-selected]
   */
  isSelected?: boolean
  /**
   * Whether to apply transition color.
   */
  transitionColor?: boolean
  /**
   * The color of the checkmark.
   */
  color?: 'neutral' | 'muted' | (string & {})
}

export const Checkmark = ({
  className,
  isSelected = true,
  animations,
  transitionColor,
  color = 'neutral',
  ...props
}: CheckmarkProps) => {
  const { application, components } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor ?? false

  const resolvedAnimations = animations ?? components?.checkmark?.defaultAnimations

  return (
    <Check
      {...props}
      aria-hidden={props['aria-label'] ? undefined : true}
      role={props['aria-label'] ? 'img' : undefined}
      data-selected={isSelected || undefined}
      className={cn(
        ...(resolvedAnimations?.map((item) => checkmarkStyles({ animations: item })) ?? []),
        checkmarkStyles({ transitionColor: resolvedTransitionColor }),
        className,
        `checkmark-${color}`
      )}
    />
  )
}

import { type HTMLAttributes } from 'react'

import { useNSUI } from '@/provider/useNSUI'
import { cn } from '@/utils/cn'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  transitionColor?: boolean
}

import { skeletonStyles } from './Skeleton.styles'

export const Skeleton = ({ className, transitionColor, ...props }: SkeletonProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  return (
    <div
      {...props}
      className={cn(skeletonStyles({ transitionColor: resolvedTransitionColor }), className)}
      aria-hidden="true"
    />
  )
}

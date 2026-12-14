import { type HTMLAttributes } from 'react'

import { cn } from '@/utils/cn'

export type SkeletonProps = HTMLAttributes<HTMLDivElement>

import { skeletonStyles } from './Skeleton.styles'

export const Skeleton = ({ className, ...props }: SkeletonProps) => {
  return <div {...props} className={cn(skeletonStyles(), className)} aria-hidden="true" />
}

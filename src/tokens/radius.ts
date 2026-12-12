import type { Radius } from '@/types/radius'

export const radiusTokens = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  full: 'rounded-full'
} satisfies Record<Radius, string>

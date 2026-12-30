import {
  Group,
  type GroupProps,
  Panel,
  type PanelProps,
  Separator,
  type SeparatorProps
} from 'react-resizable-panels'

import { cn } from '@/utils/cn'

import {
  resizableGroupStyles,
  resizablePanelStyles,
  resizableSeparatorStyles
} from './Resizable.styles'

export type ResizableGroupProps = GroupProps

export const ResizableGroup = ({ className, ...props }: ResizableGroupProps) => {
  return <Group {...props} className={cn(resizableGroupStyles(), className)} />
}

export type ResizableSeparatorProps = SeparatorProps

export const ResizableSeparator = ({ className, ...props }: ResizableSeparatorProps) => {
  return <Separator {...props} className={cn(resizableSeparatorStyles(), className)} />
}

export type ResizablePanelProps = PanelProps

export const ResizablePanel = ({ className, ...props }: ResizablePanelProps) => {
  return <Panel {...props} className={cn(resizablePanelStyles(), className)} />
}

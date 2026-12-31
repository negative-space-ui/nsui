import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '@/ui/action/button/Button'

import { Tooltip } from './Tooltip'
import { TooltipTrigger } from './TooltipTrigger'

const meta = {
  title: 'Data Display/Overlay/Tooltip',
  component: Tooltip,
  subcomponents: { TooltipTrigger },
  tags: ['autodocs'],
  args: {
    children: 'Some content',
    placement: 'right'
  }
} satisfies Meta<typeof Tooltip>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <TooltipTrigger>
      <Button>Hover me</Button>
      <Tooltip {...args} />
    </TooltipTrigger>
  ),
  args: {}
}

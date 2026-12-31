import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '@/ui/action/button/Button'
import { DialogTrigger } from '@/ui/layout/dialog/DialogTrigger'

import { Popover } from './Popover'

const meta = {
  title: 'Data Display/Overlay/Popover',
  component: Popover,
  subcomponents: { DialogTrigger },
  tags: ['autodocs'],
  args: {
    children: 'Some content',
    placement: 'right'
  }
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <DialogTrigger>
      <Button>Toggle Popover</Button>
      <Popover {...args} />
    </DialogTrigger>
  ),
  args: {}
}

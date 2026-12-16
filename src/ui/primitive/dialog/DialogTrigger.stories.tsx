import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '@/ui/action/button/Button'

import { DialogTrigger } from './DialogTrigger'

const meta = {
  title: 'Primitive/Dialog trigger',
  component: DialogTrigger,
  tags: ['autodocs'],
  args: {
    children: <Button>Open Dialog</Button>
  }
} satisfies Meta<typeof DialogTrigger>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

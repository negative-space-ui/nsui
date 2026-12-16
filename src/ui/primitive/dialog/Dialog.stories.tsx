import type { Meta, StoryObj } from '@storybook/react'

import { Dialog } from './Dialog'

const meta = {
  title: 'Primitive/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  args: {
    children: 'Dialog content'
  }
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

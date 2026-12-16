import type { Meta, StoryObj } from '@storybook/react'

import { Body } from './Body'

const meta = {
  title: 'Layout/Typography/Body',
  component: Body,
  tags: ['autodocs'],
  args: {
    children: 'Body example'
  }
} satisfies Meta<typeof Body>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

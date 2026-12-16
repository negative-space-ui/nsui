import type { Meta, StoryObj } from '@storybook/react'

import { Label } from './Label'

const meta = {
  title: 'Layout/Typography/Label',
  component: Label,
  tags: ['autodocs'],
  args: {
    children: 'Label text'
  }
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const IsDanger: Story = {
  args: {
    isDanger: true
  }
}

export const WithIndicator: Story = {
  args: {
    isRequired: true
  }
}

import type { Meta, StoryObj } from '@storybook/react'

import { TextField } from './TextField'

const meta = {
  title: 'Data Entry/Form/Text field',
  component: TextField,
  tags: ['autodocs'],
  args: {
    classNames: { root: 'w-60' },
    label: 'Name',
    description: 'Please enter your full name',
    error: 'Name is required'
  }
} satisfies Meta<typeof TextField>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = {
  args: {
    isInvalid: true
  }
}

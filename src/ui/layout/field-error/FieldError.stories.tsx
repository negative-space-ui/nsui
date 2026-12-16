import type { Meta, StoryObj } from '@storybook/react'

import { FieldError } from './FieldError'

const meta = {
  title: 'Layout/Field error',
  component: FieldError,
  tags: ['autodocs'],
  args: {
    children: 'Field error text'
  }
} satisfies Meta<typeof FieldError>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

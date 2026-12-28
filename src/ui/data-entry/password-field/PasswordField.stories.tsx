import type { Meta, StoryObj } from '@storybook/react'

import { PasswordField } from './PasswordField'

const meta = {
  title: 'Data Entry/Form/Password field',
  component: PasswordField,
  tags: ['autodocs'],
  args: {
    classNames: { root: 'w-60' },
    label: 'Password',
    description: 'Enter your password',
    error: 'Password is required'
  }
} satisfies Meta<typeof PasswordField>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = {
  args: {
    isInvalid: true
  }
}

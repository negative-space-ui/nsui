import type { Meta, StoryObj } from '@storybook/react'

import { TextField } from '../../data-entry/text-field/TextField'
import { FieldError } from './FieldError'

const meta = {
  title: 'Layout/Typography/Field error',
  component: FieldError,
  tags: ['autodocs']
} satisfies Meta<typeof FieldError>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <TextField isInvalid error="Field error text" classNames={{ input: { root: 'sr-only' } }} />
  )
}

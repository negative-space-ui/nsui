import type { Meta, StoryObj } from '@storybook/react'

import { RadioGroup } from './RadioGroup'

const meta = {
  title: 'Data Entry/Form/Radio group',
  component: RadioGroup,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' }
    ],
    description: 'Select an option',
    error: 'This field is required'
  }
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Invalid: Story = {
  args: {
    isInvalid: true
  }
}

import type { Meta, StoryObj } from '@storybook/react'

import { Checkmark } from './Checkmark'

const meta = {
  title: 'Data Display/Checkmark',
  component: Checkmark,
  tags: ['autodocs']
} satisfies Meta<typeof Checkmark>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

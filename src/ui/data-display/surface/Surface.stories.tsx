import type { Meta, StoryObj } from '@storybook/react'

import { Surface } from './Surface'

const meta = {
  title: 'Data Display/Surface',
  component: Surface,
  tags: ['autodocs'],
  args: {
    children: 'Surface content'
  }
} satisfies Meta<typeof Surface>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

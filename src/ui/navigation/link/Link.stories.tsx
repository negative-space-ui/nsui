import type { Meta, StoryObj } from '@storybook/react'

import { Link } from './Link'

const meta = {
  title: 'Navigation/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    children: 'Click me',
    href: 'https://example.com',
    target: '_blank'
  }
} satisfies Meta<typeof Link>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

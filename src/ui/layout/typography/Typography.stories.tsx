import type { Meta, StoryObj } from '@storybook/react'

import { Typography, type TypographyAs } from './Typography'

const meta = {
  title: 'Layout/Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: { type: 'select' },
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span'] satisfies TypographyAs[]
    }
  },
  args: {
    children: 'Sample Typography'
  }
} satisfies Meta<typeof Typography>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Muted: Story = {
  args: {
    color: 'muted'
  }
}

export const Weight: Story = {
  render: (props) => (
    <>
      <Typography {...props} weight="normal">
        Normal Weight
      </Typography>
      <Typography {...props} weight="medium">
        Medium Weight
      </Typography>
      <Typography {...props} weight="semibold">
        Semibold Weight
      </Typography>
      <Typography {...props} weight="bold">
        Bold Weight
      </Typography>
    </>
  )
}

export const Underline: Story = {
  args: {
    underline: true
  }
}

export const Headings: Story = {
  render: (props) => (
    <>
      <Typography {...props} as="h1">
        Heading 1
      </Typography>
      <Typography {...props} as="h2">
        Heading 2
      </Typography>
      <Typography {...props} as="h3">
        Heading 3
      </Typography>
      <Typography {...props} as="h4">
        Heading 4
      </Typography>
      <Typography {...props} as="h5">
        Heading 5
      </Typography>
      <Typography {...props} as="h6">
        Heading 6
      </Typography>
    </>
  )
}

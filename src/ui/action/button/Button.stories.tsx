import type { Meta, StoryObj } from '@storybook/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { Button } from './Button'

const meta = {
  title: 'Action/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    prefix: { control: 'text' }
  },
  args: {
    classNames: {
      root: 'w-25'
    },
    children: 'Click me'
  }
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (props) => (
    <div className="flex flex-col items-start gap-3">
      <Button {...props}>Default</Button>
      <Button {...props} variant="outline">
        Outline
      </Button>
      <Button {...props} variant="ghost">
        Ghost
      </Button>
      <Button {...props} variant="none">
        None
      </Button>
    </div>
  )
}

export const Danger: Story = {
  render: (props) => (
    <div className="flex flex-col items-start gap-3">
      <Button {...props} isDanger>
        Click me
      </Button>
      <Button {...props} variant="outline" isDanger>
        Click me
      </Button>
      <Button {...props} variant="ghost" isDanger>
        Click me
      </Button>
    </div>
  )
}

export const WithPrefix: Story = {
  args: {
    children: 'Back',
    prefix: <ArrowLeft className="size-5" />
  }
}

export const WithSuffix: Story = {
  args: {
    children: 'Next',
    suffix: <ArrowRight className="size-5" />
  }
}

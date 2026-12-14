import type { Meta, StoryObj } from '@storybook/react'
import { Lock, User } from 'lucide-react'

import { Input } from './Input'

const meta = {
  title: 'Data Entry/Input/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    classNames: { root: 'w-60' },
    placeholder: 'Enter text'
  }
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-2">
      <Input {...args} variant="solid" />
      <Input {...args} variant="underline" />
    </div>
  )
}

export const PrefixAndSuffix: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-2">
      <Input {...args} prefix={<User className="text-muted-foreground h-4.5 w-4.5" />} />
      <Input {...args} suffix={<Lock className="text-muted-foreground h-4.5 w-4.5" />} />
    </div>
  )
}

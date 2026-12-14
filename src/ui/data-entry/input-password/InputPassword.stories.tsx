import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'

import { Button } from '../../action/button/Button'
import { InputPassword } from './InputPassword'

const meta = {
  title: 'Data Entry/Input/Input password',
  component: InputPassword,
  tags: ['autodocs'],
  args: {
    classNames: { root: 'w-60' },
    placeholder: 'Type your password'
  }
} satisfies Meta<typeof InputPassword>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const ToggleVisibilityControlled: Story = {
  render: (args) => {
    const [isVisible, setIsVisible] = useState(false)

    return (
      <div className="flex flex-col items-start gap-3">
        <InputPassword {...args} isVisible={isVisible} onToggleVisibility={setIsVisible} />
        <Button onClick={() => setIsVisible(!isVisible)}>Toggle Visibility</Button>
      </div>
    )
  }
}

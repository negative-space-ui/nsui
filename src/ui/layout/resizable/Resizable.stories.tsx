import type { Meta, StoryObj } from '@storybook/react'

import { ResizableGroup, ResizablePanel, ResizableSeparator } from './Resizable'

const meta = {
  title: 'Layout/Resizable',
  component: ResizableGroup,
  subcomponents: { ResizablePanel, ResizableSeparator },
  tags: ['autodocs'],
  args: {
    orientation: 'horizontal',
    style: { height: 300 }
  },
  argTypes: {
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] }
  },
  render: (args) => (
    <ResizableGroup {...args}>
      <ResizablePanel defaultSize="20%" minSize="10%" maxSize="40%" className="p-4">
        Panel 1
      </ResizablePanel>
      <ResizableSeparator />
      <ResizablePanel className="p-4">Panel 2</ResizablePanel>
    </ResizableGroup>
  )
} satisfies Meta<typeof ResizableGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {}

export const Vertical: Story = {
  args: { orientation: 'vertical' }
}

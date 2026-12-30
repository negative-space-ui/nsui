import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '@/ui/action/button/Button'
import { Dialog } from '@/ui/layout/dialog/Dialog'
import { DialogTrigger } from '@/ui/layout/dialog/DialogTrigger'

import { Modal } from './Modal'

const meta = {
  title: 'Data Display/Overlay/Modal',
  component: Modal,
  subcomponents: { DialogTrigger },
  tags: ['autodocs'],
  args: {
    children: 'Some content'
  }
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <DialogTrigger>
      <Button>Toggle Modal</Button>
      <Modal isDismissable {...args}>
        <Dialog>
          <p className="text-center">Some content</p>
        </Dialog>
      </Modal>
    </DialogTrigger>
  ),
  args: { children: undefined }
}

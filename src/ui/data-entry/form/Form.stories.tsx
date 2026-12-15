import type { Meta, StoryObj } from '@storybook/react'
import { z } from 'zod'

import { useSchemaForm } from '@/hooks/useSchemaForm'

import { Button } from '../../action/button/Button'
import { TextField } from '../text-field/TextField'
import { Form } from './Form'

const requiredValidator = (value: string) => (value ? null : 'This field is required')

const schema = z.object({
  name: z.string().min(1, 'Name is required')
})

const meta = {
  title: 'Data Entry/Form/Form',
  component: Form,
  tags: ['autodocs']
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Form onSubmit={(e) => e.preventDefault()}>
      <TextField name="name" label="Name" validate={requiredValidator} />
      <Button type="submit">Submit</Button>
    </Form>
  )
}

export const ServerErrors: Story = {
  render: () => (
    <Form
      validationErrors={{ email: 'This email is already registered' }}
      onSubmit={(e) => e.preventDefault()}
    >
      <TextField name="email" label="Email" />
      <Button type="submit">Submit</Button>
    </Form>
  )
}

const SchemaFormExample = () => {
  const form = useSchemaForm({
    schema,
    onValid: async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }
  })

  return (
    <Form onSubmit={form.onSubmit} validationErrors={form.validationErrors}>
      <TextField name="name" label="Name" />
      <Button type="submit" isDisabled={form.isSubmitting}>
        {form.isSubmitting ? 'Sending...' : 'Submit'}
      </Button>
    </Form>
  )
}

export const WithSchemaForm: Story = {
  render: () => <SchemaFormExample />
}

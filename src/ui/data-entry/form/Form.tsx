import type { Ref } from 'react'
import { Form as AriaForm, type FormProps as AriaFormProps } from 'react-aria-components'

import { cn } from '@/utils/cn'

import { formStyles } from './Form.styles'

export interface FormProps extends AriaFormProps {
  ref?: Ref<HTMLFormElement>
}

export const Form = ({ className = undefined, ref, ...props }: FormProps) => {
  return <AriaForm {...props} ref={ref} className={cn(formStyles(), className)} />
}

Form.displayName = 'Form'

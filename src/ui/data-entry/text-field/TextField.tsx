import type { CSSProperties } from 'react'
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { FieldError, type FieldErrorProps } from '../../layout/field-error/FieldError'
import { Label, type LabelProps } from '../../layout/label/Label'
import { Input, type InputProps } from '../input/Input'
import { textFieldStyles } from './TextField.styles'

export interface TextFieldProps extends AriaTextFieldProps {
  classNames?: {
    root?: string
    label?: NonNullable<LabelProps['classNames']>
    input?: NonNullable<InputProps['classNames']>
    error?: string
  }
  styles?: {
    root?: CSSProperties
    label?: NonNullable<LabelProps['styles']>
    input?: NonNullable<InputProps['styles']>
    error?: CSSProperties
  }
  label?: LabelProps['children']
  error?: FieldErrorProps['children']
}

export const TextField = ({
  classNames,
  styles,
  label,
  error,
  isInvalid,
  isRequired,
  ...props
}: TextFieldProps) => {
  return (
    <AriaTextField
      {...props}
      className={cn(textFieldStyles(), classNames?.root)}
      isInvalid={isInvalid}
      isRequired={isRequired}
      style={styles?.root}
    >
      <Label
        styles={styles?.label}
        classNames={classNames?.label}
        isRequired={isRequired}
        isDanger={isInvalid}
      >
        {label}
      </Label>

      <Input classNames={classNames?.input} styles={styles?.input} />

      <FieldError style={styles?.error} className={classNames?.error}>
        {error}
      </FieldError>
    </AriaTextField>
  )
}

import type { CSSProperties } from 'react'
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { FieldError, type FieldErrorProps } from '../../layout/field-error/FieldError'
import { Label, type LabelProps } from '../../layout/label/Label'
import { InputPassword, type InputPasswordProps } from '../input-password/InputPassword'
import { passwordFieldStyles } from './PasswordField.styles'

export interface PasswordFieldProps extends AriaTextFieldProps {
  /**
   * Custom class names for the different parts of the component.
   */
  classNames?: {
    root?: string
    label?: NonNullable<LabelProps['classNames']>
    input?: NonNullable<InputPasswordProps['classNames']>
    error?: string
  }
  /**
   * Custom styles for the different parts of the component.
   */
  styles?: {
    root?: CSSProperties
    label?: NonNullable<LabelProps['styles']>
    input?: NonNullable<InputPasswordProps['styles']>
    error?: CSSProperties
  }
  /**
   * The label content for the password field.
   */
  label?: LabelProps['children']
  /**
   * The error message content for the password field.
   */
  error?: FieldErrorProps['children']
  /**
   * Props to be passed to the underlying InputPassword component.
   */
  inputProps?: InputPasswordProps
}

export const PasswordField = ({
  classNames,
  styles,
  label,
  error,
  isInvalid,
  isRequired,
  inputProps,
  ...props
}: PasswordFieldProps) => {
  return (
    <AriaTextField
      {...props}
      className={cn(passwordFieldStyles(), classNames?.root)}
      isInvalid={isInvalid}
      isRequired={isRequired}
      style={styles?.root}
    >
      {({ isInvalid: isFieldInvalid }) => (
        <>
          <Label
            styles={styles?.label}
            classNames={classNames?.label}
            isRequired={isRequired}
            isDanger={isFieldInvalid}
          >
            {label}
          </Label>
          <InputPassword {...inputProps} classNames={classNames?.input} styles={styles?.input} />
          <FieldError style={styles?.error} className={classNames?.error}>
            {error}
          </FieldError>
        </>
      )}
    </AriaTextField>
  )
}

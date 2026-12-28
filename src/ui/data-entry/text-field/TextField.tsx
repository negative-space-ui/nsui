import type { CSSProperties } from 'react'
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { Body } from '../../layout/body/Body'
import { FieldError, type FieldErrorProps } from '../../layout/field-error/FieldError'
import { Label, type LabelProps } from '../../layout/label/Label'
import { Input, type InputProps } from '../input/Input'
import { textFieldDescriptionStyles, textFieldStyles } from './TextField.styles'

export interface TextFieldProps extends AriaTextFieldProps {
  /**
   * Custom class names for the different parts of the component.
   */
  classNames?: {
    root?: string
    label?: NonNullable<LabelProps['classNames']>
    input?: NonNullable<InputProps['classNames']>
    description?: string
    error?: string
  }
  /**
   * Custom styles for the different parts of the component.
   */
  styles?: {
    root?: CSSProperties
    label?: NonNullable<LabelProps['styles']>
    input?: NonNullable<InputProps['styles']>
    description?: CSSProperties
    error?: CSSProperties
  }
  /**
   * The label content for the text field.
   */
  label?: LabelProps['children']
  /**
   * The description content for the text field.
   */
  description?: string
  /**
   * The error message content for the text field.
   */
  error?: FieldErrorProps['children']
  /**
   * Props to be passed to the underlying Input component.
   */
  inputProps?: InputProps
}

export const TextField = ({
  classNames,
  styles,
  label,
  description,
  error,
  isInvalid,
  isRequired,
  inputProps,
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
          <Input {...inputProps} classNames={classNames?.input} styles={styles?.input} />
          {description && (
            <Body
              slot="description"
              className={cn(textFieldDescriptionStyles(), classNames?.description)}
              style={styles?.description}
            >
              {description}
            </Body>
          )}
          <FieldError style={styles?.error} className={classNames?.error}>
            {error}
          </FieldError>
        </>
      )}
    </AriaTextField>
  )
}

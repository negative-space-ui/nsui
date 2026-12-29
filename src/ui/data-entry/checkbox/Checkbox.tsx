import { Minus } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'
import {
  CheckboxButton,
  CheckboxField,
  type CheckboxFieldProps as AriaCheckboxFieldProps
} from 'react-aria-components'

import { useNSUI } from '@/provider/useNSUI'
import type { Radius } from '@/types/radius'
import { cn } from '@/utils/cn'

import { Checkmark } from '../../data-display/checkmark/Checkmark'
import { Body } from '../../layout/body/Body'
import { FieldError, type FieldErrorProps } from '../../layout/field-error/FieldError'
import {
  checkboxDescriptionStyles,
  checkboxFieldStyles,
  checkboxIndicatorStyles,
  checkboxStyles
} from './Checkbox.styles'

export interface CheckboxProps extends Omit<
  AriaCheckboxFieldProps,
  'children' | 'className' | 'style'
> {
  /**
   * The label content for the checkbox.
   */
  children?: ReactNode
  /**
   * Custom class names for the different parts of the component.
   */
  classNames?: {
    root?: string
    checkbox?: string
    indicator?: string
    description?: string
    error?: string
  }
  /**
   * Custom styles for the different parts of the component.
   */
  styles?: {
    root?: CSSProperties
    checkbox?: CSSProperties
    indicator?: CSSProperties
    description?: CSSProperties
    error?: CSSProperties
  }
  /**
   * The description content for the checkbox field.
   */
  description?: string
  /**
   * The error message content for the checkbox field.
   */
  error?: FieldErrorProps['children']
  /**
   * The radius of the checkbox indicator.
   */
  radius?: Radius
  /**
   * The color of the checkbox indicator.
   */
  transitionColor?: boolean
  color?: 'neutral' | (string & {})
}

export const Checkbox = ({
  children,
  classNames,
  styles,
  radius,
  description,
  error,
  transitionColor,
  isInvalid,
  color = 'neutral',
  ...props
}: CheckboxProps) => {
  const { application } = useNSUI()

  const resolvedTransitionColor = transitionColor ?? application?.transitionColor

  const resolvedRadius = radius ?? application?.radius

  const resolvedColor = isInvalid ? 'danger' : color

  return (
    <CheckboxField
      {...props}
      className={cn(checkboxFieldStyles(), classNames?.root)}
      style={styles?.root}
      isInvalid={isInvalid}
    >
      <CheckboxButton
        className={cn(
          checkboxStyles({ transitionColor: resolvedTransitionColor }),
          classNames?.checkbox,
          `checkbox--${resolvedColor}`
        )}
        style={styles?.checkbox}
      >
        {({ isSelected, isIndeterminate }) => (
          <>
            <span
              aria-hidden="true"
              className={cn(
                checkboxIndicatorStyles({ radius: resolvedRadius }),
                classNames?.indicator
              )}
              style={styles?.indicator}
            >
              {isIndeterminate ? (
                <Minus className="checkmark" data-selected />
              ) : (
                <Checkmark isSelected={isSelected} color="inherit" />
              )}
            </span>
            {children && <span>{children}</span>}
          </>
        )}
      </CheckboxButton>

      {description && (
        <Body
          slot="description"
          className={cn(checkboxDescriptionStyles(), classNames?.description)}
          style={styles?.description}
        >
          {description}
        </Body>
      )}
      <FieldError className={classNames?.error} style={styles?.error}>
        {error}
      </FieldError>
    </CheckboxField>
  )
}

import type { CSSProperties, ReactNode } from 'react'
import {
  RadioGroup as AriaRadioGroup,
  type RadioGroupProps as AriaRadioGroupProps
} from 'react-aria-components'

import { cn } from '@/utils/cn'

import { Body } from '../../layout/body/Body'
import { FieldError, type FieldErrorProps } from '../../layout/field-error/FieldError'
import { Label, type LabelProps } from '../../layout/label/Label'
import {
  radioGroupDescriptionStyles,
  radioGroupItemsStyles,
  radioGroupStyles
} from './Radio.styles'
import { RadioItem, type RadioItemProps } from './RadioItem'

export interface RadioGroupItem extends Omit<RadioItemProps, 'children'> {
  /**
   * The label content for the item.
   */
  label: ReactNode
}

export interface RadioGroupProps
  extends
    Omit<AriaRadioGroupProps, 'children' | 'className' | 'style'>,
    Pick<RadioItemProps, 'radius' | 'transitionColor' | 'color' | 'animations'> {
  /**
   * Custom class names for the different parts of the component.
   */
  classNames?: {
    root?: string
    label?: NonNullable<LabelProps['classNames']>
    items?: string
    item?: NonNullable<RadioItemProps['classNames']>
    description?: string
    error?: string
  }
  /**
   * Custom styles for the different parts of the component.
   */
  styles?: {
    root?: CSSProperties
    label?: NonNullable<LabelProps['styles']>
    items?: CSSProperties
    item?: NonNullable<RadioItemProps['styles']>
    description?: CSSProperties
    error?: CSSProperties
  }
  /**
   * The items to be rendered.
   */
  items: RadioGroupItem[]
  /**
   * The label content for the group.
   */
  label?: LabelProps['children']
  /**
   * The description content for the group.
   */
  description?: string
  /**
   * The error message content for the group.
   */
  error?: FieldErrorProps['children']
}

export const RadioGroup = ({
  items,
  label,
  description,
  error,
  classNames,
  animations,
  styles,
  radius,
  transitionColor,
  color,
  ...props
}: RadioGroupProps) => {
  return (
    <AriaRadioGroup
      {...props}
      className={cn(radioGroupStyles(), classNames?.root)}
      style={styles?.root}
    >
      {({ isInvalid }) => (
        <>
          {label && (
            <Label
              classNames={classNames?.label}
              styles={styles?.label}
              isRequired={props.isRequired}
              isDanger={isInvalid}
            >
              {label}
            </Label>
          )}

          <div className={cn(radioGroupItemsStyles(), classNames?.items)} style={styles?.items}>
            {items.map(({ label: itemLabel, ...item }) => (
              <RadioItem
                key={item.value}
                radius={radius}
                animations={animations}
                transitionColor={transitionColor}
                color={color}
                classNames={classNames?.item}
                styles={styles?.item}
                {...item}
              >
                {itemLabel}
              </RadioItem>
            ))}
          </div>

          {description && (
            <Body
              slot="description"
              className={cn(radioGroupDescriptionStyles(), classNames?.description)}
              style={styles?.description}
            >
              {description}
            </Body>
          )}
          <FieldError className={classNames?.error} style={styles?.error}>
            {error}
          </FieldError>
        </>
      )}
    </AriaRadioGroup>
  )
}

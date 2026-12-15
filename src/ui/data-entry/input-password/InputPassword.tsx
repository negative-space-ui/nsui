import { Eye, EyeOff } from 'lucide-react'
import { type CSSProperties, useState } from 'react'

import { cn } from '@/utils/cn'

import { Button } from '../../action/button/Button'
import { Input, type InputProps } from '../input/Input'
import { inputPasswordIconStyles, inputPasswordStyles } from './InputPassword.styles'

export interface InputPasswordProps extends InputProps {
  /**
   * Additional class names for the input and its elements.
   */
  classNames?: NonNullable<InputProps['classNames']> & {
    icon?: string
  }
  /**
   * Additional styles for the input and its elements.
   */
  styles?: NonNullable<InputProps['styles']> & {
    icon?: CSSProperties
  }
  /**
   * Controls the visibility of the password.
   */
  isVisible?: boolean
  /**
   * Callback fired when the visibility of the password is toggled.
   */
  onToggleVisibility?: (isVisible: boolean) => void
}

export const InputPassword = ({
  isVisible,
  onToggleVisibility,
  classNames,
  styles,
  ...props
}: InputPasswordProps) => {
  const [internalVisible, setInternalVisible] = useState(false)

  const showPassword = isVisible ?? internalVisible

  const handleToggle = () => {
    const nextVisible = !showPassword

    setInternalVisible(nextVisible)
    onToggleVisibility?.(nextVisible)
  }

  return (
    <Input
      {...props}
      type={showPassword ? 'text' : 'password'}
      classNames={{
        ...classNames,
        root: cn(inputPasswordStyles(), classNames?.root)
      }}
      styles={styles}
      suffix={
        <Button variant="none" onClick={handleToggle}>
          {showPassword ? (
            <EyeOff
              className={cn(inputPasswordIconStyles(), classNames?.icon)}
              style={styles?.icon}
            />
          ) : (
            <Eye className={cn(inputPasswordIconStyles(), classNames?.icon)} style={styles?.icon} />
          )}
        </Button>
      }
    />
  )
}

InputPassword.displayName = 'InputPassword'

import { useMemo } from 'react'

import { NSUIContext, type NSUIContextValue } from './NSUIContext'

export function NSUIProvider({
  children,
  ...props
}: NSUIContextValue & { children: React.ReactNode }) {
  const contextValue = useMemo<NSUIContextValue>(
    () => ({
      ...props,
      application: {
        ...props.application,
        radius: props.application?.radius ?? 'md',
        transitionColor: props.application?.transitionColor ?? true
      },
      components: {
        button: {
          defaultVariant: props.components?.button?.defaultVariant ?? 'solid'
        },
        checkmark: {
          defaultAnimations: props.components?.checkmark?.defaultAnimations ?? ['fade', 'pop']
        },
        input: {
          defaultVariant: props.components?.input?.defaultVariant ?? 'solid'
        },
        link: {
          defaultUnderline: props.components?.link?.defaultUnderline ?? true
        },
        modal: {
          defaultAnimations: props.components?.modal?.defaultAnimations ?? ['fade', 'scale']
        },
        popover: {
          defaultAnimations: props.components?.popover?.defaultAnimations ?? ['fade', 'scale']
        },
        radio: {
          defaultAnimations: props.components?.radio?.defaultAnimations ?? ['fade']
        },
        tooltip: {
          defaultAnimations: props.components?.tooltip?.defaultAnimations ?? ['fade', 'scale']
        }
      }
    }),
    [props]
  )

  return <NSUIContext.Provider value={contextValue}>{children}</NSUIContext.Provider>
}

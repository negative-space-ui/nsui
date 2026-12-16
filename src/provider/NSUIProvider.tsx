import { useMemo } from 'react'

import { NSUIContext, type NSUIContextProps, type NSUIContextValue } from './NSUIContext'

export function NSUIProvider({ children, value }: NSUIContextProps & { value?: NSUIContextValue }) {
  const contextValue = useMemo<NSUIContextValue>(
    () => ({
      ...value,
      application: {
        ...value?.application,
        radius: value?.application?.radius ?? 'md',
        transitionColor: value?.application?.transitionColor ?? true
      },
      components: {
        button: {
          defaultVariant: value?.components?.button?.defaultVariant ?? 'solid'
        },
        input: {
          defaultVariant: value?.components?.input?.defaultVariant ?? 'solid'
        },
        popover: {
          defaultAnimations: {
            fade: value?.components?.popover?.defaultAnimations?.fade ?? true,
            scale: value?.components?.popover?.defaultAnimations?.scale ?? true
          }
        }
      }
    }),
    [value]
  )

  return <NSUIContext.Provider value={contextValue}>{children}</NSUIContext.Provider>
}

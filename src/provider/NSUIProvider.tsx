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
        input: {
          defaultVariant: props.components?.input?.defaultVariant ?? 'solid'
        },
        link: {
          defaultUnderline: props.components?.link?.defaultUnderline ?? true
        },
        modal: {
          defaultAnimations: {
            fade: props.components?.modal?.defaultAnimations?.fade ?? true,
            scale: props.components?.modal?.defaultAnimations?.scale ?? true
          }
        },
        popover: {
          defaultAnimations: {
            fade: props.components?.popover?.defaultAnimations?.fade ?? true,
            scale: props.components?.popover?.defaultAnimations?.scale ?? true
          }
        },
        tooltip: {
          defaultAnimations: {
            fade: props.components?.tooltip?.defaultAnimations?.fade ?? true,
            scale: props.components?.tooltip?.defaultAnimations?.scale ?? true
          }
        }
      }
    }),
    [props]
  )

  return <NSUIContext.Provider value={contextValue}>{children}</NSUIContext.Provider>
}

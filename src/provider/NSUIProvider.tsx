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
      }
    }),
    [value]
  )

  return <NSUIContext.Provider value={contextValue}>{children}</NSUIContext.Provider>
}

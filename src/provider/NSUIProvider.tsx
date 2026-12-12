import { NSUIContext, type NSUIContextProps, type NSUIContextValue } from './NSUIContext'

export function NSUIProvider({ children, value }: NSUIContextProps & { value?: NSUIContextValue }) {
  const contextValue: NSUIContextValue = {
    ...value,
    application: {
      ...value?.application,
      radius: value?.application?.radius ?? 'md'
    }
  }

  return <NSUIContext.Provider value={contextValue}>{children}</NSUIContext.Provider>
}

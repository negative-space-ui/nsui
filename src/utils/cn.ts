import type { ClassNameOrFunction } from 'react-aria-components'

export function cn(...classes: (string | null | undefined | false)[]) {
  return classes.filter(Boolean).join(' ')
}

type TVStyles<TVariants extends object> = (props: TVariants & { className?: string }) => string

export function composeTV<TProps, TVariants extends object>(
  className: ClassNameOrFunction<TProps> | null | undefined,
  styles: TVStyles<TVariants>,
  variants: TVariants,
  ...additionalClasses: (string | undefined | false)[]
) {
  return (renderProps: TProps & { defaultClassName: string | undefined }) => {
    const customClassName = typeof className === 'function' ? className(renderProps) : className

    return styles({
      ...variants,
      className: cn(renderProps.defaultClassName, customClassName, ...additionalClasses)
    } as TVariants & { className?: string })
  }
}

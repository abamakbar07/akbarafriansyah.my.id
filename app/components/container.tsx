import type { ElementType, HTMLAttributes, ReactNode } from 'react'

type ContainerProps = {
  as?: ElementType
  className?: string
  children?: ReactNode
} & HTMLAttributes<HTMLElement>

export function Container({ as: Component = 'div', className = '', children, ...props }: ContainerProps) {
  return (
    <Component className={`mx-auto w-full max-w-page px-5 sm:px-8 ${className}`.trim()} {...props}>
      {children}
    </Component>
  )
}

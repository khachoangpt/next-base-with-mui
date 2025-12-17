import type { IconWrapperProps } from './types'

export const IconWrapper = ({ className, ...props }: IconWrapperProps) => {
  return <div className={`w-fit ${className}`} {...props} />
}

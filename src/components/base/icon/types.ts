import type { DetailedHTMLProps, HTMLAttributes, SVGProps } from 'react'

type IconProps = Readonly<
  SVGProps<SVGSVGElement> & {
    wrapperClassName?: string
  }
>

type IconWrapperProps = Readonly<
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>
>

export type { IconProps, IconWrapperProps }

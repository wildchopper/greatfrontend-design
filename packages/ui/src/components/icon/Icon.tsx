import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from 'react'

import './Icon.css'

export type IconProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  icon: ReactNode
  children?: never
  size?: CSSProperties['width']
  containerSize?: CSSProperties['width']
}

type IconStyle = CSSProperties & {
  '--wds-icon-size'?: string
  '--wds-icon-container-size'?: string
}

function toCssSize(size: CSSProperties['width']) {
  return typeof size === 'number' ? `${size}px` : size
}

export default function Icon({
  icon,
  size,
  containerSize,
  className,
  style,
  'aria-hidden': ariaHidden = true,
  ...spanProps
}: IconProps) {
  const iconClassName = className ? `wds-icon ${className}` : 'wds-icon'
  const iconStyle: IconStyle = {
    '--wds-icon-size': toCssSize(size),
    '--wds-icon-container-size': toCssSize(containerSize),
    ...style,
  }

  return (
    <span
      {...spanProps}
      className={iconClassName}
      style={iconStyle}
      aria-hidden={ariaHidden}
      data-sized={size !== undefined ? 'true' : undefined}
    >
      {icon}
    </span>
  )
}

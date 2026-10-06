import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import Icon from '../icon/Icon'

import './Button.css'

type NativeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'>

type ButtonDesignProps = {
    hierarchy?: 'primary' | 'secondary' | 'tertiary' | 'link-color' | 'link-gray' | 'destructive'
    size?: 'md' | 'lg' | 'xl' | '2xl'
}

type ButtonWithLabelProps = NativeButtonProps & ButtonDesignProps & {
    iconOnly?: false
    children: ReactNode
    leftIcon?: ReactNode
    rightIcon?: ReactNode
    icon?: never
}

type IconOnlyButtonProps = NativeButtonProps & ButtonDesignProps & {
    iconOnly: true
    icon: ReactNode
    children?: never
    leftIcon?: never
    rightIcon?: never
    'aria-label': string
}

export type ButtonProps = ButtonWithLabelProps | IconOnlyButtonProps

export default function Button({
    children,
    leftIcon,
    rightIcon,
    icon,
    iconOnly = false,
    hierarchy = 'primary',
    size = 'md',
    type = 'button',
    className,
    ...buttonProps
}: ButtonProps) {
    const buttonClassName = className
        ? `wds-button ${className}`
        : 'wds-button'

    return (
        <button
            {...buttonProps}
            type={type}
            className={buttonClassName}
            data-hierarchy={hierarchy}
            data-size={size}
            data-icon-only={iconOnly ? 'true' : undefined}
        >
            {iconOnly ? (
                <Icon icon={icon} className="wds-button__icon" />
            ) : (
                <>
                    {leftIcon && (
                        <Icon icon={leftIcon} className="wds-button__icon" />
                    )}
                    <span>{children}</span>
                    {rightIcon && (
                        <Icon icon={rightIcon} className="wds-button__icon" />
                    )}
                </>
            )}
        </button>
    )
}

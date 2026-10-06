import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import Icon from '../icon/Icon'

import './RadioCard.css'

type NativeRadioCardProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'children' | 'type' | 'size'
>

export type RadioCardSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

type RadioCardDesignProps = {
    size?: RadioCardSize
}

type RadioCardWithTextProps = NativeRadioCardProps & RadioCardDesignProps & {
    iconOnly?: false
    radioCardText: ReactNode
    leftIcon?: ReactNode
    rightIcon?: ReactNode
    icon?: never
}

type IconOnlyRadioCardProps = NativeRadioCardProps & RadioCardDesignProps & {
    iconOnly: true
    icon: ReactNode
    radioCardText?: never
    leftIcon?: never
    rightIcon?: never
    'aria-label': string
}

export type RadioCardProps =
    | RadioCardWithTextProps
    | IconOnlyRadioCardProps

export default function RadioCard({
    radioCardText,
    leftIcon,
    rightIcon,
    icon,
    iconOnly = false,
    size = 'md',
    className,
    ...inputProps
}: RadioCardProps) {
    const controlClassName = className
        ? `wds-radio-card__control ${className}`
        : 'wds-radio-card__control'

    return (
        <label
            className="wds-radio-card"
            data-size={size}
            data-icon-only={iconOnly ? 'true' : undefined}
        >
            <input
                {...inputProps}
                className={controlClassName}
                type="radio"
            />

            {iconOnly ? (
                <Icon icon={icon} className="wds-radio-card__icon" />
            ) : (
                <>
                    {leftIcon && (
                        <Icon icon={leftIcon} className="wds-radio-card__icon" />
                    )}
                    <span className="wds-radio-card__text">
                        {radioCardText}
                    </span>
                    {rightIcon && (
                        <Icon icon={rightIcon} className="wds-radio-card__icon" />
                    )}
                </>
            )}
        </label>
    )
}

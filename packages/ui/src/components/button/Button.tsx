import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import './Button.css';

type NativeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'children'>;

type ButtonDesignProps = {
    hierarchy?: 'primary' | 'secondary' | 'tertiary' | 'link-color' | 'link-gray' | 'destructive';
    size?: 'md' | 'lg' | 'xl' | '2xl';
};

type ButtonWithLabelProps = NativeButtonProps & ButtonDesignProps & {
    iconOnly?: false;
    children: ReactNode;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    icon?: never;
};

type IconOnlyButtonProps = NativeButtonProps & ButtonDesignProps & {
    iconOnly: true;
    icon: ReactNode;
    children?: never;
    leftIcon?: never;
    rightIcon?: never;
    'aria-label': string;
};

export type ButtonProps = ButtonWithLabelProps | IconOnlyButtonProps;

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
        : 'wds-button';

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
                <span className="wds-button__icon" aria-hidden="true">
                    {icon}
                </span>
            ) : (
                <>
                    {leftIcon && (
                        <span className="wds-button__icon" aria-hidden="true">
                            {leftIcon}
                        </span>
                    )}
                    <span>{children}</span>
                    {rightIcon && (
                        <span className="wds-button__icon" aria-hidden="true">
                            {rightIcon}
                        </span>
                    )}
                </>
            )}
        </button>
    );
}

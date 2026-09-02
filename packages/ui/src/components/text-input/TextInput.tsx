import {
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react'
import './TextInput.css'

export type TextInputType =
  | 'text'
  | 'email'
  | 'password'
  | 'search'
  | 'tel'
  | 'url'

type NativeInputProps = Omit<
  ComponentPropsWithoutRef<'input'>,
  'children' | 'type'
>

type SharedInputProps = {
  errors: string[]
  label?: string
  hint?: string
}

type PasswordToggleLabels = {
  show: string
  hide: string
}

type NonPasswordInputProps = {
  type: Exclude<TextInputType, 'password'>
  revealable?: never
  passwordToggleLabels?: never
  trailingIcon?: ReactNode
  visibleTrailingIcon?: never
}

type PasswordInputProps =
  | {
      type: 'password'
      revealable: true
      passwordToggleLabels: PasswordToggleLabels
      trailingIcon: ReactNode
      visibleTrailingIcon: ReactNode
    }
  | {
      type: 'password'
      revealable?: false
      passwordToggleLabels?: never
      trailingIcon?: ReactNode
      visibleTrailingIcon?: never
    }

type DefaultInputProps = {
  variant: 'default'
  leadingIcon?: never
}

type IconLeadingInputProps = {
  variant: 'icon-leading'
  leadingIcon: ReactNode
}

export type TextInputProps = NativeInputProps &
  SharedInputProps &
  (DefaultInputProps | IconLeadingInputProps) &
  (NonPasswordInputProps | PasswordInputProps)

export default function TextInput({
  label,
  variant,
  type,
  revealable,
  passwordToggleLabels,
  hint,
  leadingIcon,
  trailingIcon,
  visibleTrailingIcon,
  errors,
  id: externalId,
  className,
  'aria-invalid': externalInvalid,
  'aria-describedby': externalDescribedBy,
  ...inputProps
}: TextInputProps) {
  const generatedId = useId()
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)
  const inputId = externalId ?? `${generatedId}-input`
  const hintId = `${generatedId}-hint`
  const errorId = `${generatedId}-error`
  const hasErrors = errors.length > 0
  const ariaInvalid = hasErrors ? true : externalInvalid
  const isInvalid =
    ariaInvalid === true ||
    ariaInvalid === 'true' ||
    ariaInvalid === 'grammar' ||
    ariaInvalid === 'spelling'
  const controlClassName = className
    ? `wds-text-input__control ${className}`
    : 'wds-text-input__control'
  const isRevealablePassword = type === 'password' && revealable === true
  const resolvedType = isRevealablePassword && isPasswordVisible ? 'text' : type
  const passwordActionLabel = passwordToggleLabels
    ? isPasswordVisible
      ? passwordToggleLabels.hide
      : passwordToggleLabels.show
    : undefined
  const passwordActionIcon = isPasswordVisible
    ? visibleTrailingIcon
    : trailingIcon
  const supportingTextId = hasErrors
    ? errorId
    : hint
      ? hintId
      : undefined
  const describedBy = [externalDescribedBy, supportingTextId]
    .filter(Boolean)
    .join(' ') || undefined

  return (
    <div
      className="wds-text-input"
      data-invalid={isInvalid ? 'true' : undefined}
      data-disabled={inputProps.disabled ? 'true' : undefined}
    >
      {label && (
        <label className="wds-text-input__label" htmlFor={inputId}>
          {label}
        </label>
      )}

      <div className="wds-text-input__field">
        {variant === 'icon-leading' && (
          <span
            className="wds-text-input__icon wds-text-input__icon--leading"
            aria-hidden="true"
          >
            {leadingIcon}
          </span>
        )}

        <input
          {...inputProps}
          id={inputId}
          className={controlClassName}
          type={resolvedType}
          aria-invalid={ariaInvalid}
          aria-describedby={describedBy}
        />

        {isRevealablePassword ? (
          <button
            className="wds-text-input__action"
            type="button"
            aria-label={passwordActionLabel}
            aria-controls={inputId}
            disabled={inputProps.disabled}
            onClick={() => {
              setIsPasswordVisible((visible) => !visible)
            }}
          >
            <span
              className="wds-text-input__icon wds-text-input__icon--trailing"
              aria-hidden="true"
            >
              {passwordActionIcon}
            </span>
          </button>
        ) : trailingIcon ? (
          <span
            className="wds-text-input__icon wds-text-input__icon--trailing"
            aria-hidden="true"
          >
            {trailingIcon}
          </span>
        ) : undefined}
      </div>

      {hasErrors ? (
        <div className="wds-text-input__errors" id={errorId}>
          {errors.map((error, index) => (
            <span className="wds-text-input__error" key={`${index}-${error}`}>
              {error}
            </span>
          ))}
        </div>
      ) : hint ? (
        <span className="wds-text-input__hint" id={hintId}>
          {hint}
        </span>
      ) : undefined}
    </div>
  )
}

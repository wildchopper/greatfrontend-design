import {
  useId,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
} from 'react'
import './TextArea.css'

type NativeTextAreaProps = Omit<
  ComponentPropsWithoutRef<'textarea'>,
  'children'
>

export type TextAreaResize = 'none' | 'vertical'

export type TextAreaProps = NativeTextAreaProps & {
  label?: string
  errors: string[]
  characterLimit?: number
  resize?: TextAreaResize
}

type TextAreaValue = ComponentPropsWithoutRef<'textarea'>['value']

function getCharacterCount(value: TextAreaValue) {
  return value === undefined || value === null ? 0 : String(value).length
}

export default function TextArea({
  label,
  errors,
  characterLimit,
  resize = 'vertical',
  id: externalId,
  className,
  value,
  defaultValue,
  disabled,
  onChange,
  'aria-invalid': externalInvalid,
  'aria-describedby': externalDescribedBy,
  ...textAreaProps
}: TextAreaProps) {
  const generatedId = useId()
  const [uncontrolledCharacterCount, setUncontrolledCharacterCount] =
    useState(() => getCharacterCount(defaultValue))
  const textAreaId = externalId ?? `${generatedId}-textarea`
  const errorId = `${generatedId}-error`
  const counterId = `${generatedId}-counter`
  const isControlled = value !== undefined
  const characterCount = isControlled
    ? getCharacterCount(value)
    : uncontrolledCharacterCount
  const hasCharacterLimit = characterLimit !== undefined
  const isLimitExceeded =
    hasCharacterLimit && characterCount > characterLimit
  const hasErrors = errors.length > 0
  const ariaInvalid = hasErrors || isLimitExceeded ? true : externalInvalid
  const isInvalid =
    ariaInvalid === true ||
    ariaInvalid === 'true' ||
    ariaInvalid === 'grammar' ||
    ariaInvalid === 'spelling'
  const controlClassName = className
    ? `wds-text-area__control ${className}`
    : 'wds-text-area__control'
  const supportingTextId = hasErrors
    ? errorId
    : hasCharacterLimit
      ? counterId
      : undefined
  const describedBy = [externalDescribedBy, supportingTextId]
    .filter(Boolean)
    .join(' ') || undefined

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    if (!isControlled) {
      setUncontrolledCharacterCount(event.currentTarget.value.length)
    }

    onChange?.(event)
  }

  return (
    <div
      className="wds-text-area"
      data-invalid={isInvalid ? 'true' : undefined}
      data-limit-exceeded={isLimitExceeded ? 'true' : undefined}
      data-disabled={disabled ? 'true' : undefined}
    >
      {label && (
        <label className="wds-text-area__label" htmlFor={textAreaId}>
          {label}
        </label>
      )}

      <textarea
        {...textAreaProps}
        id={textAreaId}
        className={controlClassName}
        value={value}
        defaultValue={defaultValue}
        disabled={disabled}
        onChange={handleChange}
        aria-invalid={ariaInvalid}
        aria-describedby={describedBy}
        data-resize={resize}
      />

      {hasErrors ? (
        <div className="wds-text-area__errors" id={errorId}>
          {errors.map((error) => (
            <span className="wds-text-area__error" key={error}>
              {error}
            </span>
          ))}
        </div>
      ) : hasCharacterLimit ? (
        <span className="wds-text-area__counter" id={counterId}>
          {characterCount}/{characterLimit}
        </span>
      ) : undefined}
    </div>
  )
}

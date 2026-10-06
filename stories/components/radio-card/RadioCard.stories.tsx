import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'

import { RadioCard, type RadioCardProps } from '@wildchopper/ui'
import CreditCardIcon from '../../icons/CreditCardIcon'
import './RadioCard.stories.css'

const previewSizes = ['sm', 'md', 'lg', 'xl', '2xl'] as const
const iconPlacements = ['left', 'none', 'right', 'both', 'only'] as const
const previewVariants = [
  { size: 'sm', iconPlacement: 'left' },
  { size: 'md', iconPlacement: 'none' },
  { size: 'lg', iconPlacement: 'right' },
  { size: 'xl', iconPlacement: 'both' },
  { size: '2xl', iconPlacement: 'only' },
] as const
const previewOptions = [
  { label: 'Weekly', value: 'weekly', disabled: false },
  { label: 'Monthly', value: 'monthly', disabled: false },
  { label: 'Annually', value: 'annually', disabled: true },
] as const

type IconPlacement = typeof iconPlacements[number]

type RadioCardStoryArgs = Omit<
  RadioCardProps,
  'radioCardText' | 'iconOnly' | 'icon' | 'leftIcon' | 'rightIcon'
> & {
  radioCardText: string
  iconPlacement: IconPlacement
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="m4 5.5 3 3 3-3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RadioCardExample({
  radioCardText,
  iconPlacement,
  'aria-label': accessibleLabel,
  ...inputProps
}: RadioCardStoryArgs) {
  if (iconPlacement === 'only') {
    return (
      <RadioCard
        {...inputProps}
        iconOnly
        icon={<CreditCardIcon />}
        aria-label={accessibleLabel ?? radioCardText}
      />
    )
  }

  return (
    <RadioCard
      {...inputProps}
      radioCardText={radioCardText}
      aria-label={accessibleLabel}
      leftIcon={
        iconPlacement === 'left' || iconPlacement === 'both'
          ? <CreditCardIcon />
          : undefined
      }
      rightIcon={
        iconPlacement === 'both'
          ? <ChevronDownIcon />
          : iconPlacement === 'right'
            ? <CreditCardIcon />
            : undefined
      }
    />
  )
}

const meta = {
  title: 'Components/RadioCard',
  component: RadioCard,
  args: {
    radioCardText: 'Radio card',
    size: 'md',
    iconPlacement: 'none',
    disabled: false,
  },
  argTypes: {
    radioCardText: {
      control: 'text',
    },
    size: {
      control: 'select',
      options: previewSizes,
    },
    iconPlacement: {
      control: 'select',
      options: iconPlacements,
      description: 'Storybook-only selector for the icon composition.',
    },
    disabled: {
      control: 'boolean',
    },
    checked: {
      control: false,
    },
    onChange: {
      control: false,
    },
  },
  render: (args) => <RadioCardExample {...args} />,
} satisfies Meta<RadioCardStoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    layout: 'centered',
  },
}

function RadioCardPreview() {
  const groupId = useId()

  return (
    <main className="wds-radio-card-preview">
      <div className="wds-radio-card-preview__content">
        {previewOptions.map((option) => (
          <fieldset
            className="wds-radio-card-preview__group"
            key={option.value}
            aria-label={option.label}
            disabled={option.disabled}
          >
            <div className="wds-radio-card-preview__row">
              {previewVariants.map(({ size, iconPlacement }) => (
                <RadioCardExample
                  key={iconPlacement}
                  radioCardText={option.label}
                  size={size}
                  iconPlacement={iconPlacement}
                  name={`${groupId}-${iconPlacement}`}
                  value={option.value}
                  defaultChecked={option.value === 'monthly'}
                  disabled={option.disabled}
                />
              ))}
            </div>
          </fieldset>
        ))}
      </div>
    </main>
  )
}

export const Preview: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true,
    },
  },
  render: () => <RadioCardPreview />,
}

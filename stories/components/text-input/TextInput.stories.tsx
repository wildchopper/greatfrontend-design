import type { Meta, StoryObj } from '@storybook/react-vite'

import { TextInput } from '@wildchopper/ui'
import './TextInput.stories.css'

function MailIcon() {
  return (
    <svg
      width="17"
      height="15"
      viewBox="0 0 17 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0.833333 0H15.8333C16.2936 0 16.6667 0.3731 16.6667 0.833333V14.1667C16.6667 14.6269 16.2936 15 15.8333 15H0.833333C0.3731 15 0 14.6269 0 14.1667V0.833333C0 0.3731 0.3731 0 0.833333 0ZM15 3.5316L8.39317 9.44833L1.66667 3.51328V13.3333H15V3.5316ZM2.09288 1.66667L8.38492 7.21833L14.5842 1.66667H2.09288Z"
        fill="currentColor"
      />
    </svg>
  )
}

function HelpIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M10 14.167h.008M8.058 7.5a2.083 2.083 0 1 1 3.409 1.608c-.884.73-1.467 1.142-1.467 2.142M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 10s2.5-4.167 7.5-4.167S17.5 10 17.5 10s-2.5 4.167-7.5 4.167S2.5 10 2.5 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="1.667" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function EyeOffIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.5 2.5 17.5 17.5M7.64 5.975A7.929 7.929 0 0 1 10 5.625c5 0 7.5 4.375 7.5 4.375a12.213 12.213 0 0 1-2.117 2.75M11.767 11.767a2.5 2.5 0 0 1-3.534-3.534M4.617 7.25A12.213 12.213 0 0 0 2.5 10S5 14.375 10 14.375c.847 0 1.61-.125 2.3-.342"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const meta = {
  title: 'Components/TextInput',
  component: TextInput,
  args: {
    variant: 'default',
    type: 'text',
    label: 'Label',
    hint: 'Add a helpful hint for this field.',
    placeholder: 'Enter a value',
    errors: [],
    disabled: false,
    required: false,
  },
  argTypes: {
    label: {
      control: 'text',
    },
    hint: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    variant: {
      control: 'select',
      options: ['default', 'icon-leading'],
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url'],
    },
    errors: {
      control: 'object',
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    leadingIcon: {
      control: false,
    },
    trailingIcon: {
      control: false,
    },
    revealable: {
      control: false,
    },
    passwordToggleLabels: {
      control: false,
    },
    visibleTrailingIcon: {
      control: false,
    },
  },
  render: ({ variant, leadingIcon: _leadingIcon, ...args }) =>
    variant === 'icon-leading' ? (
      <TextInput
        {...args}
        variant="icon-leading"
        leadingIcon={<MailIcon />}
      />
    ) : (
      <TextInput {...args} variant="default" />
    ),
} satisfies Meta<typeof TextInput>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Preview: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true,
    },
  },
  render: () => (
    <main className="wds-text-input-preview-canvas">
      <div className="wds-text-input-preview-content">
        <TextInput
          variant="default"
          type="email"
          label="Email"
          placeholder="name@email.com"
          hint="This is a hint text."
          trailingIcon={<HelpIcon />}
          errors={[]}
        />

        <TextInput
          variant="icon-leading"
          type="email"
          label="Email"
          placeholder="name@email.com"
          hint="This is a hint text."
          leadingIcon={<MailIcon />}
          trailingIcon={<HelpIcon />}
          errors={[]}
        />

        <TextInput
          variant="default"
          type="email"
          label="Email"
          placeholder="name@email.com"
          hint="This is a hint text."
          trailingIcon={<HelpIcon />}
          errors={[]}
          disabled
        />

        <TextInput
          variant="default"
          type="email"
          label="Email"
          defaultValue="name@email.com"
          hint="This is a hint text."
          trailingIcon={<HelpIcon />}
          errors={['This is an error message.']}
        />
      </div>
    </main>
  ),
}

export const Password: Story = {
  parameters: {
    layout: 'centered',
    controls: {
      disable: true,
    },
  },
  render: () => (
    <div className="wds-text-input-password-example">
      <TextInput
        variant="default"
        type="password"
        label="Password"
        placeholder="Enter your password"
        hint="Use at least eight characters."
        revealable
        passwordToggleLabels={{
          show: 'Show password',
          hide: 'Hide password',
        }}
        trailingIcon={<EyeIcon />}
        visibleTrailingIcon={<EyeOffIcon />}
        errors={[]}
      />
    </div>
  ),
}

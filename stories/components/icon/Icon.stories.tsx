import type { Meta, StoryObj } from '@storybook/react-vite'

import { Icon } from '@wildchopper/ui'
import MailIcon from '../../icons/MailIcon'
import StarIcon from '../../icons/StarIcon'

const meta = {
  title: 'Components/Icon',
  component: Icon,
  parameters: {
    layout: 'centered',
  },
  args: {
    icon: <StarIcon />,
    size: 16,
    containerSize: 20,
  },
  argTypes: {
    icon: {
      control: false,
    },
    size: {
      control: { type: 'number', min: 1 },
      description: 'Square SVG size. Numbers are pixels; CSS lengths are also supported.',
    },
    containerSize: {
      control: { type: 'number', min: 1 },
      description: 'Square container size. Omit it to fit the icon content.',
    },
  },
  render: (args) => (
    <Icon
      {...args}
      style={{ outline: '1px dashed var(--wds-color-neutral-400)' }}
    />
  ),
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const IntrinsicSize: Story = {
  args: {
    size: undefined,
    containerSize: 20,
    icon: <MailIcon />,
  },
}

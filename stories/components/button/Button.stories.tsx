import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '@wildchopper/ui'
import StarIcon from '../../icons/StarIcon'
import './Button.stories.css'

const previewHierarchies = [
  'primary',
  'secondary',
  'tertiary',
  'link-color',
  'link-gray',
  'destructive',
] as const

const meta = {
  title: 'Components/Button',
  component: Button,
  args: {
    children: 'Button',
    hierarchy: 'primary',
    size: 'md',
    onClick: () => undefined,
  },
  argTypes: {
    children: {
      control: 'text',
    },
    hierarchy: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary', 'destructive', 'link-color', 'link-gray'],
    },
    size: {
      control: 'select',
      options: ['md', 'lg', 'xl', '2xl'],
    },
    leftIcon: {
      control: false,
    },
    rightIcon: {
      control: false,
    },
    icon: {
      control: false,
    },
    iconOnly: {
      control: false,
    },
    onClick: {
      control: false,
    },
  },
} satisfies Meta<typeof Button>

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
    <main className="wds-button-preview-canvas">
      <div className="wds-button-preview-list">
        {previewHierarchies.map((hierarchy) => (
          <div key={hierarchy} className="wds-button-preview-row">
            <Button hierarchy={hierarchy} size="md">
              Button CTA
            </Button>
            <Button hierarchy={hierarchy} size="lg" leftIcon={<StarIcon />}>
              Button CTA
            </Button>
            <Button hierarchy={hierarchy} size="xl" rightIcon={<StarIcon />}>
              Button CTA
            </Button>
            <Button hierarchy={hierarchy} size="2xl">
              Button CTA
            </Button>
            <Button
              hierarchy={hierarchy}
              size="2xl"
              iconOnly
              icon={<StarIcon />}
              aria-label="Button CTA"
            />
          </div>
        ))}
      </div>
    </main>
  ),
}

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '@wildchopper/ui';
import './Button.stories.css';

const previewHierarchies = [
  'primary',
  'secondary',
  'tertiary',
  'link-color',
  'link-gray',
  'destructive',
] as const;

function StarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7.92549 12.3333L3.02726 15.0751L4.12124 9.56937L0 5.75819L5.57433 5.09726L7.92549 0L10.2766 5.09726L15.8509 5.75819L11.7297 9.56937L12.8237 15.0751L7.92549 12.3333ZM7.92549 10.7417L10.8746 12.3924L10.2159 9.07757L12.6972 6.78292L9.34105 6.38496L7.92549 3.31599L6.5099 6.38496L3.15369 6.78292L5.63501 9.07757L4.97635 12.3924L7.92549 10.7417Z"
        fill="currentColor"
      />
    </svg>
  );
}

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
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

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
};

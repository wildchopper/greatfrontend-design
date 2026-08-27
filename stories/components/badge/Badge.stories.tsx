import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from '@wildchopper/ui';
import './Badge.stories.css';

const previewThemes = ['neutral', 'error', 'warning', 'success', 'brand'] as const;
const previewSizes = ['small', 'medium', 'large'] as const;

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: {
    label: 'Badge',
    tone: 'neutral',
    size: 'medium',
  },
  argTypes: {
    label: {
      control: 'text',
    },
    tone: {
      control: 'select',
      options: ['neutral', 'brand', 'success', 'warning', 'error'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
} satisfies Meta<typeof Badge>;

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
    <main className="wds-badge-preview-canvas">
      <div className="wds-badge-preview-grid">
        {previewThemes.flatMap((tone) =>
          previewSizes.map((size) => (
            <Badge key={`${tone}-${size}`} label="Label" tone={tone} size={size} />
          )),
        )}
      </div>
    </main>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite'

import { TextArea } from '@wildchopper/ui'
import './TextArea.stories.css'

const meta = {
  title: 'Components/TextArea',
  component: TextArea,
  args: {
    label: 'Description',
    placeholder: 'Write your message...',
    errors: [],
    characterLimit: 500,
    resize: 'vertical',
    disabled: false,
    required: false,
  },
  argTypes: {
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    errors: {
      control: 'object',
    },
    characterLimit: {
      control: {
        type: 'number',
        min: 0,
      },
    },
    resize: {
      control: 'inline-radio',
      options: ['none', 'vertical'],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof TextArea>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
  parameters: {
    layout: 'centered',
  },
  render: (args) => (
    <div className="wds-text-area-playground">
      <TextArea {...args} />
    </div>
  ),
}

export const Preview: Story = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      disable: true,
    },
  },
  render: () => (
    <main className="wds-text-area-preview-canvas">
      <div className="wds-text-area-preview-content">
        <TextArea
          label="Description"
          placeholder="Write your message..."
          errors={[]}
          characterLimit={500}
          resize="none"
        />

        <TextArea
          label="Description"
          placeholder="Enter a description..."
          errors={['This field is required']}
          characterLimit={500}
          resize="none"
        />

        <TextArea
          label="Description"
          placeholder="Write your message..."
          errors={[]}
          characterLimit={500}
          resize="none"
          disabled
        />
      </div>
    </main>
  ),
}

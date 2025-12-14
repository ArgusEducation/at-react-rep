import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import RangeSlider from './RangeSlider';
import './RangeSlider.module.sass';

const meta: Meta<typeof RangeSlider> = {
  title: 'Practice/RangeSlider',
  component: RangeSlider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RangeSlider>;

const ResponsiveSliderComponent = (args: any) => (
  <div
    style={{
      width: '100%',
      maxWidth: '1200px',
      minWidth: '300px',
      padding: '20px',
      border: '1px solid #eee',
      borderRadius: '8px',
      resize: 'horizontal',
      overflow: 'auto',
    }}
  >
    <RangeSlider {...args} />
  </div>
);

export const Default: Story = {
  render: (args) => <ResponsiveSliderComponent {...args} />,
  args: {
    min: 0,
    max: 100,
    step: 5,
  },
};

import { Pill } from './index';
import markdownNotes from './Pill.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Pill',
    component: Pill,
    tags: ['test-dark-theme'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'A dropdown item\'s extra detail.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Pill>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: 'FR',
    },
} satisfies Story;

export const Reversed = {
    args: {
        children: 'FR',
        isReversed: true,
    },
} satisfies Story;

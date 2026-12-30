import markdownNotes from './GlobalStyle_layout.md?raw';
import { GlobalStyle } from './index';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Utilities/GlobalStyle',
    component: GlobalStyle,
    tags: ['internal', '!manifest'],

    parameters: {
        componentSubtitle: 'Layout',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof GlobalStyle>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {},
} satisfies Story;

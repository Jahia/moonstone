import { Paper } from './index';
import markdownNotes from './Paper.md?raw';
import { Typography } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Paper',
    component: Paper,
    parameters: {
        componentSubtitle: 'A raised surface that groups a block of related content.',
        docs: { description: { component: markdownNotes } },
    },
    args: { children: 'Content here' },
} satisfies Meta<typeof Paper>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'aria-labelledby': 'content-title',
        'children': <Typography component="h2" id="content-title" variant="heading">Content</Typography>,
    },
} satisfies Story;

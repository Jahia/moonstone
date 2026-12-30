import markdownNotes from './EmptyData.md?raw';
import { EmptyData } from './index';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/EmptyData',
    component: EmptyData,
    tags: ['beta'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A placeholder explaining why an area has no content.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof EmptyData>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        message: 'Try a different search term.',
    },
} satisfies Story;

export const Overview = {
    args: {
        message: 'Try a different search term.',
        icon: <Love aria-hidden="true"/>,
        title: 'No data available',
    },
    render: args => (
        <section className="storyGrid">
            <EmptyData {...args}/>
        </section>
    ),
} satisfies Story;

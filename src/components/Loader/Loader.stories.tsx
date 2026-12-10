import { Loader } from './index';
import markdownNotes from './Loader.md?raw';
import { loaderSizes } from './Loader.types';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Loader',
    component: Loader,
    tags: ['test-dark-theme'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A wait of unknown length while content loads.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Loader>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        size: 'medium',
    },
} satisfies Story;

export const Sizes = {
    args: {
        size: 'medium',
    },
    render: args => (
        <section className="storyGrid">
            {loaderSizes.map(size => <Loader key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Reversed = {
    args: {
        size: 'medium',
        isReversed: true,
    },
} satisfies Story;

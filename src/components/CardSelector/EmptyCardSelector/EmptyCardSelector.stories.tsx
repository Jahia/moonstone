import markdownNotes from './EmptyCardSelector.md?raw';
import { EmptyCardSelector } from './index';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/EmptyCardSelector',
    component: EmptyCardSelector,
    tags: ['new', 'interactive'],

    parameters: {
        componentSubtitle: 'An empty picker field, before the user selects an item.',
        docs: { description: { component: markdownNotes } },
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof EmptyCardSelector>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'No item selected',
    },
} satisfies Story;

export const Overview = {
    args: {
        label: 'No item selected',
        iconStart: <Love/>,
    },
    render: args => (
        <section className="storyColumn">
            <EmptyCardSelector {...args} data-state="default" label="Default"/>
            <EmptyCardSelector {...args} data-state="hover" label="Hover"/>
            <EmptyCardSelector {...args} data-state="active" label="Active"/>
            <EmptyCardSelector {...args} data-state="focus-visible" label="Focus"/>
            <EmptyCardSelector {...args} isDisabled data-state="disabled" label="Disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

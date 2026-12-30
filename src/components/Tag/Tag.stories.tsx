import { fn } from 'storybook/test';

import { Tag } from './index';
import markdownNotes from './Tag.md?raw';
import { tagSizes } from './Tag.types';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Tag',
    component: Tag,
    tags: ['internal', '!manifest', 'interactive'],
    parameters: {
        componentSubtitle: 'A removable attribute.',
        docs: { description: { component: markdownNotes } },
        layout: 'fullscreen',
        knobs: { disable: true },
        storysource: { disable: true },
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof Tag>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Featured',
        value: 'featured',
        onClick: fn(),
    },
} satisfies Story;

export const Overview = {
    args: {
        label: 'Featured',
        value: 'featured',
        onClick: fn(),
    },
    render: args => (
        <section className="storyGrid">
            <Tag {...args} data-state="default" label="Default"/>
            <Tag {...args} data-state="hover" label="Hover"/>
            <Tag {...args} data-state="active" label="Active"/>
            <Tag {...args} data-state="focus-visible" label="Focus"/>
            <Tag
                {...args}
                isDisabled
                data-state="disabled"
                label="Disabled"
            />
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

export const Sizes = {
    args: {
        label: 'Featured',
        value: 'featured',
        onClick: fn(),
    },
    render: args => (
        <section className="storyGrid">
            {tagSizes.map(size => <Tag key={size} {...args} label={size} size={size}/>)}
        </section>
    ),
} satisfies Story;

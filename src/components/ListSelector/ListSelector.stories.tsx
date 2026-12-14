import { fn } from 'storybook/test';

import { ListSelector } from './index';
import markdownNotes from './ListSelector.md?raw';
import { listSelectorData } from '~/data/listSelectorData';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ListSelector',
    component: ListSelector,
    tags: ['interactive'],
    parameters: {
        // The two lists and the buttons between them are wider than the 414 px of the tester iframe
        visual: { width: 520 },
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        componentSubtitle: 'Lets the user pick many values between two lists.',
        docs: { description: { component: markdownNotes } },
        actions: { argTypesRegex: '^on.*' },
    },
    argTypes: {
        children: {
            table: {
                disable: true,
            },
        },
    },
} satisfies Meta<typeof ListSelector>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        options: listSelectorData,
        values: ['1', '3', '5'],
        onChange: fn(),
    },
} satisfies Story;

export const Overview = {
    args: {
        options: listSelectorData,
        values: ['1', '3', '5'],
        onChange: fn(),
    },
    render: args => (
        <section className="storyGrid">
            <ListSelector {...args} data-state="default"/>
            <ListSelector {...args} data-state="hover"/>
            <ListSelector {...args} data-state="active"/>
            <ListSelector {...args} data-state="focus-visible"/>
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

export const ReadOnly = {
    args: {
        isReadOnly: true,
        options: listSelectorData,
        values: ['1', '3', '5'],
        onChange: fn(),
    },
} satisfies Story;

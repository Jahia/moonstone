import { useState } from 'react';
import { fn, screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ColumnChooser.md?raw';
import { ColumnChooser } from './index';
import { columnChooserData, columnChooserGroupedData, columnChooserGroupsData } from '~/data';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ColumnChooser',
    component: ColumnChooser,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'Chooses which table columns show.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ColumnChooser>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { columns: columnChooserData, value: ['firstName', 'status', 'date'], onChange: fn() },
} satisfies Story;

export const Overview = {
    args: { columns: columnChooserData, value: ['firstName', 'status', 'date'], onChange: fn() },
    render: args => (
        <section className="storyGrid">
            <ColumnChooser {...args} data-state="default"/>
            <ColumnChooser {...args} data-state="hover"/>
            <ColumnChooser {...args} data-state="active"/>
            <ColumnChooser {...args} data-state="focus-visible"/>
            <ColumnChooser {...args} isDisabled data-state="disabled"/>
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

export const Open = {
    args: { columns: columnChooserData, value: ['firstName', 'status', 'date'], onChange: fn() },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const ControlledActions = {
    args: { columns: columnChooserData, value: ['firstName', 'status', 'date'], onChange: fn() },
    render: (args) => {
        const [value, setValue] = useState(args.value);
        return (
            <ColumnChooser
                {...args}
                actions={[{ key: 'reset', label: 'Show the default columns', onClick: () => setValue(args.value) }]}
                value={value}
                onChange={setValue}
            />
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const ControlledGroups = {
    args: {
        columns: columnChooserGroupedData,
        groups: columnChooserGroupsData,
        value: ['name', 'headline', 'lastModified', 'publication'],
        onChange: fn(),
        i18n: { visibleColumns: 'Visible fields' },
    },
    render: (args) => {
        const [value, setValue] = useState(args.value);
        return (
            <ColumnChooser
                {...args}
                actions={[{ key: 'reset', label: 'Reset', onClick: () => setValue(args.value) }]}
                value={value}
                onChange={setValue}
            />
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ColumnChooser.md?raw';
import { ColumnChooser } from './index';
import { columnChooserData, columnChooserDataGrouped, columnChooserGroups } from '~/data';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ColumnChooser',
    component: ColumnChooser,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'Chooses the columns of a table and their order.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ColumnChooser>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { columns: columnChooserData },
} satisfies Story;

export const Overview = {
    args: { columns: columnChooserData },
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
    args: { columns: columnChooserData, defaultVisibleColumns: ['firstName', 'status', 'date'] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { columns: columnChooserData },
    render: ({ defaultVisibleColumns, ...args }) => {
        const [visibleColumns, setVisibleColumns] = useState(defaultVisibleColumns ?? args.columns.map(column => column.key));
        return (
            <ColumnChooser
                {...args}
                visibleColumns={visibleColumns}
                onVisibleColumnsChange={setVisibleColumns}
            />
        );
    },
} satisfies Story;

export const ResetColumns = {
    args: { columns: columnChooserData, defaultVisibleColumns: ['firstName', 'date'], resetColumns: ['firstName', 'status', 'progress'] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const Groups = {
    args: { columns: columnChooserDataGrouped, groups: columnChooserGroups, defaultVisibleColumns: ['name', 'headline'] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

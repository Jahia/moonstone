import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ColumnChooser.md?raw';
import { ColumnChooser } from './index';
import { columnChooserData, columnChooserGroups } from '~/data';

import type { Meta, StoryObj } from '@storybook/react-vite';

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
    args: { columns: columnChooserData, groups: columnChooserGroups },
} satisfies Story;

export const Open = {
    args: { columns: columnChooserData, groups: columnChooserGroups, defaultVisibleColumns: ['name', 'status'], resetColumns: ['name'] },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Choose the columns' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './Filters.md?raw';
import { Filters } from './index';
import { filtersData, filtersDataGrouped } from '~/data';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FiltersDataGroupedValues } from '~/data';

const meta = {
    title: 'Components/Filters',
    component: Filters<FiltersDataGroupedValues, 'dates'>,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        componentSubtitle: 'Lets the user choose which items of a list show.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Filters<FiltersDataGroupedValues, 'dates'>>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { filters: filtersData },
} satisfies Story;

export const Open = {
    args: { filters: filtersData, defaultValues: { status: ['published'] } },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Status: published' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const SeveralValues = {
    args: { filters: filtersData, defaultValues: { status: ['published', 'modified', 'new'] } },
} satisfies Story;

export const AddFilter = {
    args: filtersDataGrouped,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Add filter' }));
        await screen.findByRole('list', { name: 'Add filter' });
    },
} satisfies Story;

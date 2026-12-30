import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './Filters.md?raw';
import { Filters } from './index';
import { filtersData, filtersDataPath } from '~/data';

import type { FiltersProps } from './index';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FiltersDataValues } from '~/data';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Filters',
    component: Filters<FiltersDataValues>,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        componentSubtitle: 'Lets the user choose which items of a list show.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Filters<FiltersDataValues>>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { filters: filtersData },
} satisfies Story;

export const Overview = {
    args: { filters: filtersData, defaultValues: { status: ['published'] } },
    render: args => (
        <section className="storyGrid">
            <Filters {...args} data-state="default"/>
            <Filters {...args} data-state="hover"/>
            <Filters {...args} data-state="active"/>
            <Filters {...args} data-state="focus-visible"/>
            <Filters {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] button',
            active: '[data-state="active"] button',
            focusVisible: '[data-state="focus-visible"] button',
        },
    },
} satisfies Story;

export const Open = {
    args: { filters: filtersData },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Status' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { filters: filtersData },
    render: ({ defaultValues: _defaultValues, ...args }: FiltersProps<FiltersDataValues>) => {
        const [values, setValues] = useState<Partial<FiltersDataValues>>({});
        return <Filters {...args} values={values} onValuesChange={setValues}/>;
    },
} satisfies Story;

export const LongValue = {
    args: {
        filters: filtersDataPath,
        defaultValues: { path: '/sites/digitall/home/a-very-long-path/that-ends/with-an-ellipsis-on-the-chip' },
    },
} satisfies Story;

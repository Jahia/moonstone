import { useState } from 'react';
import { fn, screen, userEvent, within } from 'storybook/test';

import markdownNotes from './Filters.md?raw';
import { dateFilter, dateRangeFilter, Filters, numberFilter, optionsFilter, textFilter, toggleFilter } from './index';
import { CheckboxGroup, CheckboxItem, Input } from '~/components';
import { filtersData, filtersDataOptions, filtersDataValues } from '~/data';
import { collectionBarStatuses } from '~/data/collectionBar';
import { Publish } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Filters',
    component: Filters,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        componentSubtitle: 'The filters of a set of items.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Filters>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { filters: filtersData },
} satisfies Story;

// A state forced on the root of an item reaches its chips and Add filter
export const Overview = {
    args: { filters: filtersData },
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
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Path' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const WithValues = {
    args: { filters: filtersDataValues },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'User: Walter' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const ControlledFilters = {
    args: { filters: filtersData, onClearAll: fn() },
    render: (args) => {
        const [path, setPath] = useState('');
        const [statuses, setStatuses] = useState<string[]>([]);
        return (
            <Filters
                {...args}
                filters={[
                    {
                        key: 'path',
                        label: 'Path',
                        valueLabel: path,
                        onClear: () => setPath(''),
                        content: <Input aria-label="Path" value={path} onChange={e => setPath(e.target.value)} onClear={() => setPath('')}/>,
                    },
                    {
                        key: 'status',
                        label: 'Publication status',
                        valueLabel: statuses.join(', '),
                        isAddable: true,
                        iconStart: <Publish/>,
                        onClear: () => setStatuses([]),
                        content: (
                            <CheckboxGroup
                                name="status"
                                onChange={(_event, value, checked) => setStatuses(checked ? [...statuses, value] : statuses.filter(status => status !== value))}
                            >
                                {collectionBarStatuses.map(status => (
                                    <CheckboxItem checked={statuses.includes(status)} key={status} label={status} value={status}/>
                                ))}
                            </CheckboxGroup>
                        ),
                    },
                ]}
                onClearAll={() => {
                    setPath('');
                    setStatuses([]);
                }}
            />
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Add filter' }));
        await screen.findByRole('list', { name: 'Add filter' });
    },
} satisfies Story;

// Each factory builds a common filter: the product keeps only the value and its setter
export const ControlledFactories = {
    args: { filters: filtersData, onClearAll: fn() },
    parameters: { docs: { source: { type: 'code' } } },
    render: (args) => {
        const [path, setPath] = useState('');
        const [statuses, setStatuses] = useState<string[]>([]);
        const [isPng, setIsPng] = useState(true);
        const [size, setSize] = useState('');
        const [date, setDate] = useState('');
        const [period, setPeriod] = useState({ from: '', to: '' });
        return (
            <Filters
                {...args}
                filters={[
                    textFilter({ key: 'path', label: 'Path', value: path, onChange: setPath }),
                    optionsFilter({
                        key: 'status',
                        label: 'Publication status',
                        isAddable: true,
                        iconStart: <Publish/>,
                        options: filtersDataOptions,
                        value: statuses,
                        onChange: setStatuses,
                    }),
                    toggleFilter({ key: 'png', label: 'PNG only', isAddable: true, value: isPng, onChange: setIsPng }),
                    numberFilter({ key: 'size', label: 'Minimum size (MB)', isAddable: true, allowDecimal: true, value: size, onChange: setSize }),
                    dateFilter({ key: 'date', label: 'Modified after', isAddable: true, locale: 'en', value: date, onChange: setDate }),
                    dateRangeFilter({ key: 'period', label: 'Created', isAddable: true, locale: 'en', value: period, onChange: setPeriod }),
                ]}
                onClearAll={() => {
                    setPath('');
                    setStatuses([]);
                    setIsPng(false);
                    setSize('');
                    setDate('');
                    setPeriod({ from: '', to: '' });
                }}
            />
        );
    },
} satisfies Story;

import { useState } from 'react';

import markdownNotes from './FilterBar.md?raw';
import { FilterBar } from './index';
import { CheckboxGroup, CheckboxItem, ColumnChooser, DataTable, Filters, Input, SearchInput, Thumbnail, Typography } from '~/components';
import { columnChooserData, filtersData } from '~/data';
import { dataColumnsUser, tableFlat } from '~/data/dataTable';
import { filterBarStatuses, filterUsers } from '~/data/filterBar';
import { Person, Publish } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DataUser } from '~/data/dataTable';

const meta = {
    title: 'Components/FilterBar',
    component: FilterBar,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'The controls that filter and arrange a set of items.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof FilterBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Label', 'children': <Filters filters={filtersData}/> },
} satisfies Story;

// The product keeps the values and filters its rows: the bar only lays out the blocks
export const ControlledAboveADataTable = {
    args: { 'aria-label': 'User filters' },
    render: (args) => {
        const [statuses, setStatuses] = useState<string[]>([]);
        const [name, setName] = useState('');
        const [query, setQuery] = useState('');
        const [columns, setColumns] = useState(['firstName', 'status', 'date']);
        const rows = filterUsers(tableFlat, { statuses, name, query });

        return (
            <>
                <FilterBar
                    {...args}
                    end={(
                        <>
                            <div style={{ width: 240 }}>
                                <SearchInput aria-label="Search the users" value={query} onChange={e => setQuery(e.target.value)} onClear={() => setQuery('')}/>
                            </div>
                            <ColumnChooser columns={columnChooserData} value={columns} onChange={setColumns}/>
                        </>
                    )}
                >
                    <Filters
                        filters={[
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
                                        {filterBarStatuses.map(status => (
                                            <CheckboxItem checked={statuses.includes(status)} key={status} label={status} value={status}/>
                                        ))}
                                    </CheckboxGroup>
                                ),
                            },
                            {
                                key: 'name',
                                label: 'Name',
                                valueLabel: name,
                                isAddable: true,
                                iconStart: <Person/>,
                                onClear: () => setName(''),
                                content: (
                                    <Input
                                        aria-label="Name"
                                        placeholder="Walter"
                                        value={name}
                                        onChange={e => setName(e.target.value)}
                                        onClear={() => setName('')}
                                    />
                                ),
                            },
                        ]}
                        onClearAll={() => {
                            setStatuses([]);
                            setName('');
                        }}
                    />
                </FilterBar>
                <DataTable
                    columns={columns.flatMap(key => dataColumnsUser.filter(column => column.key === key))}
                    data={rows as DataUser[]}
                    primaryKey="id"
                />
            </>
        );
    },
} satisfies Story;

export const ControlledAboveThumbnails = {
    args: { 'aria-label': 'User filters' },
    render: (args) => {
        const [name, setName] = useState('');
        const [query, setQuery] = useState('');
        const rows = filterUsers(tableFlat, { statuses: [], name, query });

        return (
            <>
                <FilterBar
                    {...args}
                    end={(
                        <div style={{ width: 240 }}>
                            <SearchInput aria-label="Search the users" value={query} onChange={e => setQuery(e.target.value)} onClear={() => setQuery('')}/>
                        </div>
                    )}
                >
                    <Filters
                        filters={[{
                            key: 'name',
                            label: 'Name',
                            valueLabel: name,
                            onClear: () => setName(''),
                            content: (
                                <Input
                                    aria-label="Name"
                                    placeholder="Walter"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                    onClear={() => setName('')}
                                />
                            ),
                        }]}
                    />
                </FilterBar>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--moon-spacing-medium)' }}>
                    {rows.map(row => (
                        <div key={row.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--moon-spacing-small)', width: 120 }}>
                            <Thumbnail alt="" src={<Person/>} variant="icon"/>
                            <Typography isNowrap variant="caption">{row.firstName}</Typography>
                        </div>
                    ))}
                </div>
            </>
        );
    },
} satisfies Story;

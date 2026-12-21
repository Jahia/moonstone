import { useState } from 'react';

import markdownNotes from './CollectionBar.md?raw';
import { CollectionBar } from './index';
import { CheckboxGroup, CheckboxItem, ColumnChooser, CustomDropdown, DataTable, Dropdown, Filters, Input, MenuItem, SearchInput, Separator, Thumbnail, Typography } from '~/components';
import { columnChooserData, filtersData } from '~/data';
import { collectionBarStatuses, filterUsers } from '~/data/collectionBar';
import { dataColumnsUser, tableFlat } from '~/data/dataTable';
import { ArrowDown, ArrowUp, Person, Publish } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DataUser } from '~/data/dataTable';

const meta = {
    title: 'Components/CollectionBar',
    component: CollectionBar,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'The controls that filter and arrange a set of items.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof CollectionBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Label', 'children': <Filters filters={filtersData}/> },
} satisfies Story;

// The product keeps the values and filters its rows: the bar only lays out the blocks
export const ControlledAboveADataTable = {
    args: { 'aria-label': 'User filters' },
    parameters: { docs: { source: { type: 'code' } } },
    render: (args) => {
        const [statuses, setStatuses] = useState<string[]>([]);
        const [name, setName] = useState('');
        const [query, setQuery] = useState('');
        const [columns, setColumns] = useState(['firstName', 'status', 'date']);
        const rows = filterUsers(tableFlat, { statuses, name, query });

        return (
            <>
                <CollectionBar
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
                                        {collectionBarStatuses.map(status => (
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
                </CollectionBar>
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
    parameters: { docs: { source: { type: 'code' } } },
    render: (args) => {
        const [name, setName] = useState('');
        const [query, setQuery] = useState('');
        const [sortBy, setSortBy] = useState<'firstName' | 'age'>('firstName');
        const [direction, setDirection] = useState<'ascending' | 'descending'>('ascending');
        const sortOptions = [{ value: 'firstName', label: 'Name' }, { value: 'age', label: 'Age' }];
        const directionOptions = [{ value: 'ascending', label: 'Ascending' }, { value: 'descending', label: 'Descending' }];
        // A grid of thumbnails has no column header: the sort is a block of the bar, and the product sorts its items
        const rows = filterUsers(tableFlat, { statuses: [], name, query })
            .sort((a, b) => (direction === 'ascending' ? 1 : -1) * String(a[sortBy]).localeCompare(String(b[sortBy]), undefined, { numeric: true }));

        return (
            <>
                <CollectionBar
                    {...args}
                    end={(
                        <>
                            <CustomDropdown
                                icon={direction === 'ascending' ? <ArrowDown/> : <ArrowUp/>}
                                label={sortOptions.find(option => option.value === sortBy)?.label}
                                variant="outlined"
                            >
                                <MenuItem label="Sort by" variant="title"/>
                                <Dropdown data={sortOptions} value={sortBy} variant="outlined" onChange={(_event, item) => setSortBy(item.value as 'firstName' | 'age')}/>
                                <Separator spacing="medium"/>
                                <MenuItem label="Direction" variant="title"/>
                                <Dropdown data={directionOptions} value={direction} variant="outlined" onChange={(_event, item) => setDirection(item.value as 'ascending' | 'descending')}/>
                            </CustomDropdown>
                            <div style={{ width: 240 }}>
                                <SearchInput aria-label="Search the users" value={query} onChange={e => setQuery(e.target.value)} onClear={() => setQuery('')}/>
                            </div>
                        </>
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
                </CollectionBar>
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

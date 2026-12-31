import { useState } from 'react';

import markdownNotes from './CollectionBar.md?raw';
import { CollectionBar } from './index';
import { Button, CheckboxGroup, CheckboxItem, ColumnChooser, DataTable, DateTimeInput, Filters, Input, SearchInput, Thumbnail, Typography } from '~/components';
import { dataColumnsUser, tableFlat } from '~/data/dataTable';
import { Calendar, Person } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { FiltersItem } from '~/components';
import type { DataUser } from '~/data/dataTable';

const meta = {
    title: 'Components/CollectionBar',
    component: CollectionBar,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'The controls that change the items shown below.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof CollectionBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    parameters: { visual: { width: 800 } },
    args: {
        'aria-label': 'User filters',
        'start': <Button label="Status" variant="outlined"/>,
        'end': (
            <>
                <div style={{ width: 240 }}>
                    <SearchInput aria-label="Search the users" variant="outlined"/>
                </div>
                <Button label="Columns" variant="outlined"/>
            </>
        ),
    },
} satisfies Story;

type UserFilters = {
    status: string[];
    name: string;
    date: string;
};

const userFilters: FiltersItem<UserFilters, 'user'>[] = [
    {
        key: 'status',
        label: 'Status',
        isDisplayedByDefault: true,
        getValueLabels: status => status,
        selector: ({ value = [], onChange }) => (
            <CheckboxGroup
                aria-label="Status"
                name="status"
                onChange={(_event, status, isChecked) => onChange(isChecked ? [...value, status] : value.filter(other => other !== status))}
            >
                {['published', 'modified', 'new', 'unpublished', 'deleted'].map(status => (
                    <CheckboxItem checked={value.includes(status)} key={status} label={status} value={status}/>
                ))}
            </CheckboxGroup>
        ),
    },
    {
        key: 'name',
        label: 'Name',
        group: 'user',
        iconStart: <Person/>,
        getValueLabels: name => (name ? [name] : []),
        selector: ({ value = '', onChange }) => <Input aria-label="Name" value={value} onChange={e => onChange(e.target.value)}/>,
    },
    {
        key: 'date',
        label: 'Last login after',
        group: 'user',
        iconStart: <Calendar/>,
        getValueLabels: date => [date],
        selector: ({ value = null, onChange }) => (
            <DateTimeInput
                aria-label="Last login after"
                locale="en"
                type="date"
                value={value}
                onChange={(_event, date) => onChange(date?.toString())}
            />
        ),
    },
];

const includes = (text: string, part: string) => text.toLowerCase().includes(part.toLowerCase());

const getUsers = ({ status = [], name = '', date }: Partial<UserFilters>, search: string) => tableFlat.filter(user =>
    (status.length === 0 || status.includes(user.status))
    && includes(`${user.firstName} ${user.lastName}`, name)
    && (!date || user.date >= new Date(date))
    && includes(`${user.firstName} ${user.lastName} ${user.status}`, search.trim()));

const columns = dataColumnsUser.map(({ key, label }) => ({ key, label: String(label), isLocked: key === 'firstName' }));

export const AboveADataTable = {
    args: { 'aria-label': 'User controls' },
    parameters: { visual: { width: 1000 } },
    render: (args) => {
        const [values, setValues] = useState<Partial<UserFilters>>({});
        const [search, setSearch] = useState('');
        const [visibleColumns, setVisibleColumns] = useState(['firstName', 'status', 'date']);

        return (
            <>
                <CollectionBar
                    {...args}
                    end={(
                        <>
                            <div style={{ width: 240 }}>
                                <SearchInput
                                    aria-label="Search the users"
                                    value={search}
                                    variant="outlined"
                                    onChange={e => setSearch(e.target.value)}
                                    onClear={() => setSearch('')}
                                />
                            </div>
                            <ColumnChooser
                                columns={columns}
                                resetColumns={['firstName', 'status', 'date']}
                                visibleColumns={visibleColumns}
                                onVisibleColumnsChange={setVisibleColumns}
                            />
                        </>
                    )}
                    start={<Filters filters={userFilters} groups={[{ key: 'user', label: 'User' }]} values={values} onValuesChange={setValues}/>}
                />
                <DataTable
                    columns={visibleColumns.map(key => dataColumnsUser.find(column => column.key === key))}
                    data={getUsers(values, search) as DataUser[]}
                    primaryKey="id"
                />
            </>
        );
    },
} satisfies Story;

export const AboveThumbnails = {
    args: { 'aria-label': 'User controls' },
    parameters: { visual: { width: 1000 } },
    render: (args) => {
        const [values, setValues] = useState<Partial<UserFilters>>({});

        return (
            <>
                <CollectionBar
                    {...args}
                    start={<Filters filters={userFilters} groups={[{ key: 'user', label: 'User' }]} values={values} onValuesChange={setValues}/>}
                />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--moon-spacing-medium)' }}>
                    {getUsers(values, '').map(user => (
                        <div key={user.id} style={{ width: 120 }}>
                            <Thumbnail alt="" src={<Person/>} variant="icon"/>
                            <Typography isNowrap variant="caption">{`${user.firstName} ${user.lastName}`}</Typography>
                        </div>
                    ))}
                </div>
            </>
        );
    },
} satisfies Story;

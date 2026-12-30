import { useState } from 'react';

import markdownNotes from './DataTable.md?raw';
import { DataTable, TableCellActions, TableCellStatus, TableRow } from './index';
import { Button, Tooltip } from '~/components';
import { dataColumnsUser, getStatus, tableFlat, tableStructured } from '~/data/dataTable';
import { Delete, Edit, MoreVert, Visibility } from '~/icons';

import type { DataTableColumn } from './index';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { DataUser, DataUserKeys } from '~/data/dataTable';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/DataTable',
    component: DataTable<DataUser>,
    tags: ['beta', 'interactive', 'expandable'],
    parameters: {
        // The table needs more than the 414 px of the tester iframe to show every column
        visual: { width: 1024 },
        controls: { expanded: true },
        componentSubtitle: 'Builds a table from your records and columns.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        onChangeSelection: { action: 'onChangeSelection' },
        enablePagination: { control: 'boolean' },
        defaultItemsPerPage: { control: 'number' },
        itemsPerPageOptions: { control: 'object' },
        i18n: { control: 'object' },
    },
} satisfies Meta<typeof DataTable<DataUser>>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
    },
    name: 'Default DataTable (uncontrolled)',
} satisfies Story;

export const Overview: Story = {
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
        enableSelection: true,
    },
    render: args => (
        <section className="storyGrid">
            <DataTable {...args} data-state="default"/>
            <DataTable {...args} data-state="hover"/>
            <DataTable {...args} data-state="active"/>
            <DataTable {...args} data-state="focus-visible"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
};

export const Expanded = {
    args: {
        data: tableStructured,
        columns: dataColumnsUser,
        primaryKey: 'id',
        isStructured: true,
    },
} satisfies Story;

export const Controlled: Story = {
    tags: ['!test-visual'],
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
    },
    render: ({ data, columns, primaryKey }) => {
        // Sorting
        const [sortBy, setSortBy] = useState<DataUserKeys>('progress');
        const [sortDirection, setSortDirection] = useState<'ascending' | 'descending'>('descending');
        // Selection
        const [selection, setSelection] = useState<string[]>([]);
        // Pagination
        const [currentPage, setCurrentPage] = useState(1);
        const [itemsPerPage, setItemsPerPage] = useState(5);

        return (
            <DataTable
                enablePagination
                enableSelection
                enableSorting
                columns={columns}
                currentPage={currentPage}
                data={data}
                itemsPerPage={itemsPerPage}
                primaryKey={primaryKey}
                selection={selection}
                sortBy={sortBy}
                sortDirection={sortDirection}
                totalItems={tableFlat.length}
                onChangeSelection={setSelection}
                onItemsPerPageChange={setItemsPerPage}
                onPageChange={setCurrentPage}
                onSortChange={(newSortBy, newSortDirection) => {
                    setSortBy(newSortBy);
                    setSortDirection(newSortDirection);
                }}
            />
        );
    },
    name: 'Controlled DataTable',
};

export const SelectableDataTable: Story = {
    render: (args) => {
        return <DataTable {...args}/>;
    },
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
        enableSelection: true,
        enableSorting: true,
        defaultSortBy: 'progress',
    },
    name: 'Selectable DataTable (uncontrolled)',
};

export const DefaultSelectionDataTable: Story = {
    render: (args) => {
        return <DataTable {...args}/>;
    },
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
        enableSorting: true,
        defaultSortBy: 'progress',
        enableSelection: true,
        defaultSelection: ['1', '6'],
    },
    name: 'Default Selection (uncontrolled)',
};

export const InsertCells: Story = {
    render: (args) => {
        return (
            <DataTable
                {...args}
                renderRow={({ id, data, render: renderCells }) => (
                    <TableRow
                        key={id}
                    >
                        {renderCells({
                            before: (
                                <TableCellStatus color={getStatus(data.status).color}>
                                    <>
                                        {getStatus(data.status).iconStart} {getStatus(data.status).text}
                                    </>
                                </TableCellStatus>
                            ),
                            after: (
                                <TableCellActions
                                    actions={<Button aria-label="Actions" icon={<MoreVert/>} variant="ghost"/>}
                                    actionsOnHover={(
                                        <>
                                            <Tooltip label="View">
                                                <Button aria-label="View" icon={<Visibility/>} variant="ghost"/>
                                            </Tooltip>
                                            <Tooltip label="Edit">
                                                <Button aria-label="Edit" icon={<Edit/>} variant="ghost"/>
                                            </Tooltip>
                                            <Tooltip label="Delete">
                                                <Button aria-label="Delete" icon={<Delete/>} variant="ghost"/>
                                            </Tooltip>
                                        </>
                                    )}
                                />
                            ),
                        })}
                    </TableRow>
                )}
            />
        );
    },
    args: {
        data: tableFlat,
        columns: dataColumnsUser,
        primaryKey: 'id',
        enableSelection: true,
        customColumnLabels: { before: ['Status'], after: ['Actions'] },
    },
    name: 'Insert custom cells (renderRow)',
};

type DataUserWithContact = DataUser & {
    email: string;
    city: string;
    role: string;
    company: string;
};

const cities = ['Paris', 'Geneva', 'Montreal', 'Brussels', 'Lyon'];
const roles = ['Editor', 'Reviewer', 'Administrator', 'Contributor'];
const companies = ['Jahia Solutions', 'Acme Corporation', 'Globex International', 'Initech'];

const usersWithContact: DataUserWithContact[] = tableFlat.map((user, index) => ({
    ...user,
    email: `${user.firstName.toLowerCase().replace(/ /g, '.')}@example.com`,
    city: cities[index % cities.length],
    role: roles[index % roles.length],
    company: companies[index % companies.length],
}));

const columnsWithContact: DataTableColumn<DataUserWithContact>[] = [
    ...dataColumnsUser.map(column => ({
        ...column,
        width: '160px',
        isSticky: column.key === 'firstName',
    })),
    { key: 'email', label: 'Email', width: '280px' },
    { key: 'city', label: 'City', width: '160px' },
    { key: 'role', label: 'Role', width: '160px' },
    { key: 'company', label: 'Company', width: '200px' },
];

export const StickyColumns: StoryObj<typeof DataTable<DataUserWithContact>> = {
    // The table scrolls both ways inside a parent with a height, so its header sticks
    decorators: [StoryCmp => <div style={{ display: 'flex', flexDirection: 'column', height: '400px' }}><StoryCmp/></div>],
    render: args => (
        <DataTable
            {...args}
            renderRow={({ id, data, render: renderCells }) => (
                <TableRow key={id}>
                    {renderCells({
                        before: <TableCellStatus color={getStatus(data.status).color}>{getStatus(data.status).text}</TableCellStatus>,
                        after: (
                            <TableCellActions
                                isSticky
                                actions={<Button aria-label="Actions" icon={<MoreVert/>} variant="ghost"/>}
                                actionsOnHover={(
                                    <>
                                        <Tooltip label="View">
                                            <Button aria-label="View" icon={<Visibility/>} variant="ghost"/>
                                        </Tooltip>
                                        <Tooltip label="Edit">
                                            <Button aria-label="Edit" icon={<Edit/>} variant="ghost"/>
                                        </Tooltip>
                                        <Tooltip label="Delete">
                                            <Button aria-label="Delete" icon={<Delete/>} variant="ghost"/>
                                        </Tooltip>
                                    </>
                                )}
                            />
                        ),
                    })}
                </TableRow>
            )}
        />
    ),
    args: {
        data: usersWithContact,
        columns: columnsWithContact,
        primaryKey: 'id',
        enableSelection: true,
        customColumnLabels: { before: ['Status'], after: ['Actions'] },
    },
    name: 'Sticky columns',
};

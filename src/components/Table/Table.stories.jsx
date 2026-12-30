/*
    This file has been written in jsx instead of tsx due to issues using
    Typescript with react-table. When react-table v8 is released in 2021,
    these issues should be resolved.
*/

import React, { useEffect, useState } from 'react';
import { useExpanded, useRowSelect, useSortBy, useTable } from 'react-table';

import markdownNotes from './Table.md?raw';
import {
    Button,
    Checkbox,
    IconTextIcon,
    SortIndicator,
    Table,
    TableBody,
    TableBodyCell,
    TableHead,
    TableHeadCell,
    TablePagination,
    TableRow,
} from '~/components';
import {
    tableDataFlat,
    tableDataNested,
    tablePaginationDataFlat,
} from '~/data';
import { Edit, Love, Visibility } from '~/icons';

import '~/__storybook__/storybook.scss';

export default {
    title: 'Components/Table',
    component: Table,
    parameters: {
        controls: { disable: true },
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Table styling for markup you write yourself.',
        docs: { description: { component: markdownNotes } },
    },
};

const columnsWidth = {
    selection: 'auto',
    status: '120px',
    type: '120px',
    createdBy: '120px',
    lastModifiedOn: '160px',
};

export const Default = {
    args: {
        children: (
            <>
                <TableHead>
                    <TableRow>
                        <TableHeadCell>Name</TableHeadCell>
                        <TableHeadCell>Status</TableHeadCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    <TableRow>
                        <TableBodyCell>Home</TableBodyCell>
                        <TableBodyCell>Published</TableBodyCell>
                    </TableRow>
                </TableBody>
            </>
        ),
    },
};

export const Basic = {
    render: args => (
        <Table {...args}>
            <TableHead>
                <TableRow>
                    <TableHeadCell>first column</TableHeadCell>
                    <TableHeadCell>second column</TableHeadCell>
                    <TableHeadCell>third column</TableHeadCell>
                    <TableHeadCell>fourth column</TableHeadCell>
                </TableRow>
            </TableHead>
            <TableBody>
                <TableRow isHighlighted>
                    <TableBodyCell iconStart={<Love color="red"/>}>cell 1</TableBodyCell>
                    <TableBodyCell>cell 2</TableBodyCell>
                    <TableBodyCell>cell 3</TableBodyCell>
                    <TableBodyCell>
                        <Button aria-label="Edit" icon={<Edit/>} variant="ghost"/>
                        <Button aria-label="View" icon={<Visibility/>} variant="ghost"/>
                    </TableBodyCell>
                </TableRow>
                <TableRow>
                    <TableBodyCell iconStart={<Love color="red"/>}>cell 4</TableBodyCell>
                    <TableBodyCell>cell 5</TableBodyCell>
                    <TableBodyCell>cell 6</TableBodyCell>
                    <TableBodyCell>
                        <Button aria-label="Edit" icon={<Edit/>} variant="ghost"/>
                        <Button aria-label="View" icon={<Visibility/>} variant="ghost"/>
                    </TableBodyCell>
                </TableRow>
                <TableRow>
                    <TableBodyCell iconStart={<Love color="red"/>}>cell 7</TableBodyCell>
                    <TableBodyCell>cell 8</TableBodyCell>
                    <TableBodyCell>cell 9</TableBodyCell>
                    <TableBodyCell>
                        <Button aria-label="Edit" icon={<Edit/>} variant="ghost"/>
                        <Button aria-label="View" icon={<Visibility/>} variant="ghost"/>
                    </TableBodyCell>
                </TableRow>
            </TableBody>
        </Table>
    ),
};

export const BasicReactTable = {
    render: (args) => {
        const data = React.useMemo(() => tableDataFlat, []);
        const columns = React.useMemo(
            () => [
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                    Cell: (cellInfo) => {
                        const { row } = cellInfo;
                        return (
                            <IconTextIcon iconStart={row.original.name.icon}>
                                {row.values.name}
                            </IconTextIcon>
                        );
                    },
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps, getTableBodyProps, headerGroups, rows, prepareRow,
        } = useTable({ data, columns });

        return (
            <Table {...args} {...getTableProps()}>
                <TableHead>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {headerGroups.map(headerGroup => (
                        // A key is included in headerGroup.getHeaderGroupProps
                        <TableRow {...headerGroup.getHeaderGroupProps()}>
                            {/* oxlint-disable-next-line react/jsx-key */}
                            {headerGroup.headers.map(column => (
                                // A key is included in column.getHeaderProps
                                <TableHeadCell
                                    {...column.getHeaderProps()}
                                    width={column.customWidth}
                                >
                                    {column.render('Header')}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody {...getTableBodyProps()}>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {rows.map((row) => {
                        prepareRow(row);
                        return (
                            // A key is included in row.getRowProps
                            <TableRow {...row.getRowProps()}>
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {row.cells.map(cell => (
                                    // A key is included in cell.getCellProps
                                    <TableBodyCell
                                        {...cell.getCellProps()}
                                        width={cell.column.customWidth}
                                    >
                                        {cell.render('Cell')}
                                    </TableBodyCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        );
    },

    name: 'Basic Table with React-Table',
};

export const SelectableRows = {
    render: (args) => {
        const data = React.useMemo(() => tableDataFlat, []);
        const columns = React.useMemo(
            () => [
                {
                    id: 'selection',
                    Header: header => (
                        <Checkbox {...header.getToggleAllRowsSelectedProps()} aria-label="Select all rows"/>
                    ),
                    Cell: cellInfo => (
                        <Checkbox {...cellInfo.row.getToggleRowSelectedProps()} aria-label="Select row"/>
                    ),
                    customWidth: columnsWidth.selection,
                },
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                    Cell: (cellInfo) => {
                        const { row } = cellInfo;
                        return (
                            <IconTextIcon iconStart={row.original.name.icon}>
                                {row.values.name}
                            </IconTextIcon>
                        );
                    },
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps,
            getTableBodyProps,
            headerGroups,
            rows,
            prepareRow,
        } = useTable(
            {
                data,
                columns,
            },
            useRowSelect,
        );

        return (
            <Table {...args} {...getTableProps()}>
                <TableHead>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {headerGroups.map(headerGroup => (
                        // A key is included in headerGroup.getHeaderGroupProps
                        <TableRow {...headerGroup.getHeaderGroupProps()}>
                            {/* oxlint-disable-next-line react/jsx-key */}
                            {headerGroup.headers.map(column => (
                                // A key is included in column.getHeaderProps
                                <TableHeadCell
                                    {...column.getHeaderProps()}
                                    width={column.customWidth}
                                >
                                    {column.render('Header')}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody {...getTableBodyProps()}>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {rows.map((row, id) => {
                        prepareRow(row);
                        return (
                            // A key is included in row.getRowProps
                            <TableRow
                                isHighlighted={id === 1}
                                isSelected={row.isSelected}
                                {...row.getRowProps()}
                            >
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {row.cells.map(cell => (
                                    // A key is included in cell.getCellProps
                                    <TableBodyCell
                                        {...cell.getCellProps()}
                                        width={cell.column.customWidth}
                                    >
                                        {cell.render('Cell')}
                                    </TableBodyCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        );
    },

    name: 'Selectable Rows with React-Table',
};

export const SortingByColumn = {
    render: (args) => {
        const data = React.useMemo(() => tableDataFlat, []);
        const columns = React.useMemo(
            () => [
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                    Cell: (cellInfo) => {
                        const { row } = cellInfo;
                        return (
                            <IconTextIcon iconStart={row.original.name.icon}>
                                {row.values.name}
                            </IconTextIcon>
                        );
                    },
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    disableSortBy: true,
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps, getTableBodyProps, headerGroups, rows, prepareRow,
        }
            = useTable(
                {
                    data,
                    columns,
                    initialState: {
                        sortBy: [{ id: 'lastModifiedOn', desc: true }],
                    },
                    disableSortRemove: true,
                },
                useSortBy,
            );

        const renderSortIndicator = (isSorted, isSortedDesc) => {
            const direction = isSortedDesc ? 'descending' : 'ascending';
            return <SortIndicator isSorted={isSorted} direction={direction}/>;
        };

        return (
            <Table {...args} {...getTableProps()}>
                <TableHead>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {headerGroups.map(headerGroup => (
                        // A key is included in headerGroup.getHeaderGroupProps
                        <TableRow {...headerGroup.getHeaderGroupProps()}>
                            {/* oxlint-disable-next-line react/jsx-key */}
                            {headerGroup.headers.map(column => (
                                // A key is included in column.getHeaderProps
                                <TableHeadCell
                                    {...column.getHeaderProps(column.getSortByToggleProps())}
                                    iconEnd={
                                        column.canSort
                                        && renderSortIndicator(column.isSorted, column.isSortedDesc)
                                    }
                                    width={column.customWidth}
                                >
                                    {column.render('Header')}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody {...getTableBodyProps()}>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {rows.map((row) => {
                        prepareRow(row);
                        return (
                            // A key is included in row.getRowProps
                            <TableRow
                                {...row.getRowProps()}
                                isHighlighted={row.values.name === 'Highlight Row'}
                            >
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {row.cells.map(cell => (
                                    // A key is included in cell.getCellProps
                                    <TableBodyCell
                                        {...cell.getCellProps()}
                                        width={cell.column.customWidth}
                                    >
                                        {cell.render('Cell')}
                                    </TableBodyCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        );
    },

    name: 'Sorting by Column with React-Table',
};

export const ControlledPagination = {
    render: (args) => {
        const [rowsPerPage, setRowsPerPage] = useState(5);
        const [currentPage, setCurrentPage] = useState(1);
        const data = React.useMemo(
            () =>
                tablePaginationDataFlat.slice(
                    (currentPage - 1) * rowsPerPage,
                    Math.min(tablePaginationDataFlat.length, currentPage * rowsPerPage),
                ),
            [currentPage, rowsPerPage],
        );
        const columns = React.useMemo(
            () => [
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                    Cell: (cellInfo) => {
                        const { row } = cellInfo;
                        return (
                            <IconTextIcon iconStart={row.original.name.icon}>
                                {row.values.name}
                            </IconTextIcon>
                        );
                    },
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps, getTableBodyProps, headerGroups, rows, prepareRow,
        } = useTable({ data, columns });

        return (
            <>
                <Table {...args} {...getTableProps()}>
                    <TableHead>
                        {/* oxlint-disable-next-line react/jsx-key */}
                        {headerGroups.map(headerGroup => (
                            // A key is included in headerGroup.getHeaderGroupProps
                            <TableRow {...headerGroup.getHeaderGroupProps()}>
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {headerGroup.headers.map(column => (
                                    // A key is included in column.getHeaderProps
                                    <TableHeadCell
                                        {...column.getHeaderProps()}
                                        width={column.customWidth}
                                    >
                                        {column.render('Header')}
                                    </TableHeadCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableHead>
                    <TableBody {...getTableBodyProps()}>
                        {/* oxlint-disable-next-line react/jsx-key */}
                        {rows.map((row) => {
                            prepareRow(row);
                            return (
                                // A key is included in row.getRowProps
                                <TableRow {...row.getRowProps()}>
                                    {/* oxlint-disable-next-line react/jsx-key */}
                                    {row.cells.map(cell => (
                                        // A key is included in cell.getCellProps
                                        <TableBodyCell
                                            {...cell.getCellProps()}
                                            width={cell.column.customWidth}
                                        >
                                            {cell.render('Cell')}
                                        </TableBodyCell>
                                    ))}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
                <TablePagination
                    currentPage={currentPage}
                    rowsPerPage={rowsPerPage}
                    totalNumberOfRows={tablePaginationDataFlat.length}
                    onPageChange={page => setCurrentPage(page)}
                    onRowsPerPageChange={prevRowsPerPage =>
                        setRowsPerPage(prevRowsPerPage)}
                />
            </>
        );
    },

    name: 'Pagination with React-Table',
};

export const StructuredView = {
    render: (args) => {
        const data = React.useMemo(() => tableDataNested, []);
        const columns = React.useMemo(
            () => [
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps,
            getTableBodyProps,
            headerGroups,
            rows,
            prepareRow,
            toggleAllRowsExpanded,
        } = useTable(
            {
                data,
                columns,
            },
            useExpanded,
        );

        useEffect(() => {
            toggleAllRowsExpanded();
        }, [toggleAllRowsExpanded]);

        return (
            <Table {...args} {...getTableProps()}>
                <TableHead>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {headerGroups.map(headerGroup => (
                        // A key is included in headerGroup.getHeaderGroupProps
                        <TableRow {...headerGroup.getHeaderGroupProps()}>
                            {/* oxlint-disable-next-line react/jsx-key */}
                            {headerGroup.headers.map(column => (
                                // A key is included in column.getHeaderProps
                                <TableHeadCell
                                    {...column.getHeaderProps()}
                                    width={column.customWidth}
                                >
                                    {column.render('Header')}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody {...getTableBodyProps()}>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {rows.map((row) => {
                        prepareRow(row);
                        return (
                            // A key is included in row.getRowProps
                            // eslint-disable-next-line react/jsx-key
                            <TableRow {...row.getRowProps()}>
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {row.cells.map(cell => (
                                    // A key is included in cell.getCellProps
                                    <TableBodyCell
                                        {...cell.getCellProps()}
                                        isExpandableColumn={cell.column.id === 'name'}
                                        cell={cell}
                                        iconStart={row.original[cell.column.id]?.icon}
                                        row={row}
                                        width={cell.column.customWidth}
                                    >
                                        {cell.render('Cell')}
                                    </TableBodyCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        );
    },

    name: 'Structured View with React-Table',
};

export const StickyHeader = {
    render: (args) => {
        const colNum = 4;
        const rowNum = 20;
        const cols = [];
        const rows = [];

        for (let i = 1; i <= colNum; i++) {
            cols.push('column ' + i);
        }

        for (let i = 1; i <= rowNum; i++) {
            rows.push('row ' + i);
        }

        return (
            <Table {...args}>
                <TableHead isSticky>
                    <TableRow>
                        {cols.map(col => (
                            <TableHeadCell key={col}>{col}</TableHeadCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map(row => (
                        <TableRow key={row}>
                            {cols.map(col => (
                                <TableBodyCell key={row + col}>this is a cell!</TableBodyCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        );
    },
};

export const ControlledKitchenSinkFlat = {
    render: (args) => {
        const [rowsPerPage, setRowsPerPage] = useState(5);
        const [currentPage, setCurrentPage] = useState(1);
        const data = React.useMemo(
            () =>
                tablePaginationDataFlat.slice(
                    (currentPage - 1) * rowsPerPage,
                    Math.min(tablePaginationDataFlat.length, currentPage * rowsPerPage),
                ),
            [currentPage, rowsPerPage],
        );
        const columns = React.useMemo(
            () => [
                {
                    id: 'selection',
                    customWidth: columnsWidth.selection,
                    Header: header => (
                        <Checkbox {...header.getToggleAllRowsSelectedProps()} aria-label="Select all rows"/>
                    ),
                    Cell: cellInfo => (
                        <Checkbox {...cellInfo.row.getToggleRowSelectedProps()} aria-label="Select row"/>
                    ),
                },
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    disableSortBy: true,
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps, getTableBodyProps, headerGroups, rows, prepareRow,
        }
            = useTable(
                {
                    data,
                    columns,
                    initialState: {
                        sortBy: [{ id: 'lastModifiedOn', desc: true }],
                    },
                    disableSortRemove: true,
                },
                useSortBy,
                useRowSelect,
            // UseFlexLayout
            );

        const renderSortIndicator = (isSorted, isSortedDesc) => {
            const direction = isSortedDesc ? 'descending' : 'ascending';
            return <SortIndicator isSorted={isSorted} direction={direction}/>;
        };

        return (
            <>
                <Table {...args} {...getTableProps()}>
                    <TableHead isSticky>
                        {/* oxlint-disable-next-line react/jsx-key */}
                        {headerGroups.map(headerGroup => (
                            // A key is included in headerGroup.getHeaderGroupProps
                            <TableRow {...headerGroup.getHeaderGroupProps()}>
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {headerGroup.headers.map(column => (
                                    // A key is included in column.getHeaderProps
                                    <TableHeadCell
                                        {...column.getHeaderProps(column.getSortByToggleProps())}
                                        iconEnd={
                                            column.canSort
                                            && renderSortIndicator(column.isSorted, column.isSortedDesc)
                                        }
                                        width={column.customWidth}
                                    >
                                        {column.render('Header')}
                                    </TableHeadCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableHead>
                    <TableBody {...getTableBodyProps()}>
                        {/* oxlint-disable-next-line react/jsx-key */}
                        {rows.map((row, id) => {
                            prepareRow(row);
                            return (
                                // A key is included in row.getRowProps
                                <TableRow
                                    isHighlighted={id === 1}
                                    isSelected={row.isSelected}
                                    {...row.getRowProps()}
                                >
                                    {/* oxlint-disable-next-line react/jsx-key */}
                                    {row.cells.map(cell => (
                                        // A key is included in cell.getCellProps
                                        <TableBodyCell
                                            {...cell.getCellProps()}
                                            iconStart={row.original[cell.column.id]?.icon}
                                            width={cell.column.customWidth}
                                        >
                                            {cell.render('Cell')}
                                        </TableBodyCell>
                                    ))}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
                <TablePagination
                    currentPage={currentPage}
                    rowsPerPage={rowsPerPage}
                    totalNumberOfRows={tablePaginationDataFlat.length}
                    onPageChange={page => setCurrentPage(page)}
                    onRowsPerPageChange={prevRowsPerPage =>
                        setRowsPerPage(prevRowsPerPage)}
                />
            </>
        );
    },

    name: 'All features except row expansion - flat data',
};

export const KitchenSinkNested = {
    render: (args) => {
        const data = React.useMemo(() => tableDataNested, []);
        const columns = React.useMemo(
            () => [
                {
                    id: 'selection',
                    customWidth: columnsWidth.selection,
                    Header: header => (
                        <Checkbox {...header.getToggleAllRowsSelectedProps()} aria-label="Select all rows"/>
                    ),
                    Cell: cellInfo => (
                        <Checkbox {...cellInfo.row.getToggleRowSelectedProps()} aria-label="Select row"/>
                    ),
                },
                {
                    Header: 'Name',
                    id: 'name',
                    accessor: row => row.name.value,
                },
                {
                    Header: 'Status',
                    accessor: 'status',
                    disableSortBy: true,
                    customWidth: columnsWidth.status,
                },
                {
                    Header: 'Type',
                    accessor: 'type',
                    customWidth: columnsWidth.type,
                },
                {
                    Header: 'Created By',
                    accessor: 'createdBy',
                    customWidth: columnsWidth.createdBy,
                },
                {
                    Header: 'Last Modified On',
                    accessor: 'lastModifiedOn',
                    customWidth: columnsWidth.lastModifiedOn,
                },
            ],
            [],
        );

        const {
            getTableProps,
            getTableBodyProps,
            headerGroups,
            rows,
            prepareRow,
            toggleAllRowsExpanded,
        } = useTable(
            {
                data,
                columns,
                initialState: {
                    sortBy: [{ id: 'lastModifiedOn', desc: true }],
                },
                disableSortRemove: true,
            },
            useSortBy,
            useExpanded,
            useRowSelect,
            // UseFlexLayout
        );

        const renderSortIndicator = (isSorted, isSortedDesc) => {
            const direction = isSortedDesc ? 'descending' : 'ascending';
            return <SortIndicator isSorted={isSorted} direction={direction}/>;
        };

        useEffect(() => {
            toggleAllRowsExpanded();
        }, [toggleAllRowsExpanded]);

        return (
            <Table {...args} {...getTableProps()}>
                <TableHead isSticky>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {headerGroups.map(headerGroup => (
                        // A key is included in headerGroup.getHeaderGroupProps
                        <TableRow {...headerGroup.getHeaderGroupProps()}>
                            {/* oxlint-disable-next-line react/jsx-key */}
                            {headerGroup.headers.map(column => (
                                // A key is included in column.getHeaderProps
                                <TableHeadCell
                                    {...column.getHeaderProps(column.getSortByToggleProps())}
                                    iconEnd={
                                        column.canSort
                                        && renderSortIndicator(column.isSorted, column.isSortedDesc)
                                    }
                                    width={column.customWidth}
                                >
                                    {column.render('Header')}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody {...getTableBodyProps()}>
                    {/* oxlint-disable-next-line react/jsx-key */}
                    {rows.map((row, id) => {
                        prepareRow(row);
                        return (
                            // A key is included in row.getRowProps
                            <TableRow
                                isHighlighted={id === 1}
                                isSelected={row.isSelected}
                                {...row.getRowProps()}
                            >
                                {/* oxlint-disable-next-line react/jsx-key */}
                                {row.cells.map(cell => (
                                    // A key is included in cell.getCellProps
                                    <TableBodyCell
                                        {...cell.getCellProps()}
                                        isExpandableColumn={cell.column.id === 'name'}
                                        cell={cell}
                                        iconStart={row.original[cell.column.id]?.icon}
                                        row={row}
                                        width={cell.column.customWidth}
                                    >
                                        {cell.render('Cell')}
                                    </TableBodyCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        );
    },

    name: 'All features except pagination - nested data',
};

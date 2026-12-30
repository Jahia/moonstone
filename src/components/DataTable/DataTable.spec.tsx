import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { DataTable, numberColumn, stringColumn, TableCell, TableCellStatus, TableRow } from '~/components/DataTable';

type TestData = {
    id: string;
    name: string;
    age: number;
    subRows?: TestData[];
};

type StatusBarData = {
    id: string;
    name: string;
    age: number;
    status: 'Healthy' | 'Pending';
    subRows?: StatusBarData[];
};

const data: TestData[] = [
    { id: '1', name: 'Alice', age: 30 },
    { id: '2', name: 'Bob', age: 25 },
    { id: '3', name: 'Charlie', age: 35 },
];

const structuredData: TestData[] = [
    {
        id: '1',
        name: 'Parent',
        age: 50,
        subRows: [
            { id: '1.1', name: 'Child', age: 10 },
        ],
    },
];

const statusBarData: StatusBarData[] = [
    {
        id: '1',
        name: 'Parent',
        age: 50,
        status: 'Healthy',
        subRows: [
            {
                id: '1.1',
                name: 'Child',
                age: 10,
                status: 'Pending',
            },
        ],
    },
];

const columns = [
    {
        key: 'name',
        label: 'Name',
        ...stringColumn((row: TestData) => row.name),
    },
    {
        key: 'age',
        label: 'Age',
        ...numberColumn((row: TestData) => row.age),
    },
] as const;

const statusBarColumns = [
    {
        key: 'name',
        label: 'Name',
        ...stringColumn((row: StatusBarData) => row.name),
    },
    {
        key: 'age',
        label: 'Age',
        ...numberColumn((row: StatusBarData) => row.age),
    },
] as const;

const sortableColumns = [
    {
        key: 'name',
        label: 'Name',
        ...stringColumn((row: TestData) => row.name),
    },
    {
        key: 'age',
        label: 'Age',
        ...numberColumn((row: TestData) => row.age),
    },
] as const;

describe('DataTable', () => {
    it('should render headers', () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                data-moonstone="Foo"
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Name')).toBeVisible();
        expect(screen.getByText('Age')).toBeVisible();
        expect(screen.getByRole('table')).toHaveAttribute('data-moonstone', 'DataTable');
    });

    it('should render rows', () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Alice')).toBeVisible();
        expect(screen.getByText('Bob')).toBeVisible();
        expect(screen.getByText('30')).toBeVisible();
    });

    it('should render nothing when no data', () => {
        render(
            <DataTable
                columns={columns}
                data={[]}
                data-testid="dataTable"
                primaryKey="id"
            />,
        );
        expect(screen.queryByTestId('dataTable')).not.toBeInTheDocument();
    });

    it('should render custom after cells for each row', async () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                primaryKey="id"
                renderRow={({ id, data: rowData, render: renderCells }) => (
                    <TableRow data-testid={id} key={id}>
                        {renderCells({
                            after: (
                                <TableCell data-testid={`after-${id}`}>
                                    {rowData.name}
                                </TableCell>
                            ),
                        })}
                    </TableRow>
                )}
            />,
        );

        const afterItems = screen.getAllByTestId(/after-/);
        expect(afterItems).toHaveLength(3);
        afterItems.forEach((item) => {
            expect(item).toBeVisible();
        });
    });

    it('should render custom before cells for each row', async () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                primaryKey="id"
                renderRow={({ id, data: rowData, render: renderCells }) => (
                    <TableRow data-testid={id} key={id}>
                        {renderCells({
                            before: (
                                <TableCell data-testid={`before-${id}`}>
                                    {rowData.name}
                                </TableCell>
                            ),
                        })}
                    </TableRow>
                )}
            />,
        );

        const beforeItems = screen.getAllByTestId(/before-/);
        expect(beforeItems).toHaveLength(3);
        beforeItems.forEach((item) => {
            expect(item).toBeVisible();
        });
    });

    it('should set the scope of every header cell to its column', () => {
        render(
            <DataTable
                enableSelection
                columns={columns}
                data={data}
                primaryKey="id"
            />,
        );

        screen.getAllByRole('columnheader').forEach((header) => {
            expect(header).toHaveAttribute('scope', 'col');
        });
    });

    it('should name the header cells of the selection column and of the custom columns', async () => {
        render(
            <DataTable
                enableSelection
                columns={columns}
                customColumnLabels={{ before: ['Status'], after: ['Actions'] }}
                data={data}
                primaryKey="id"
                renderRow={({ id, render: renderCells }) => (
                    <TableRow key={id}>
                        {renderCells({ before: <TableCell/>, after: <TableCell/> })}
                    </TableRow>
                )}
            />,
        );

        expect(await screen.findByRole('columnheader', { name: 'Status' })).toBeInTheDocument();
        expect(screen.getByRole('columnheader', { name: 'Actions' })).toBeInTheDocument();
        expect(screen.getByRole('columnheader', { name: /^Selection/ })).toBeInTheDocument();
    });

    it('should apply custom attribute via `rowProps`', () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                primaryKey="id"
                rowProps={{ 'data-testid': 'custom-row' }}
            />,
        );
        const rows = screen.getAllByTestId('custom-row');
        expect(rows).toHaveLength(3);
        rows.forEach((row) => {
            expect(row.tagName).toBe('TR');
        });
    });

    it('should apply rowProps function per row', () => {
        render(
            <DataTable<TestData>
                columns={columns}
                data={data}
                primaryKey="id"
                rowProps={({ id }) => ({ 'data-testid': `row-${id}` })}
            />,
        );

        expect(screen.getByTestId('row-1')).toBeInTheDocument();
        expect(screen.getByTestId('row-2')).toBeInTheDocument();
        expect(screen.getByTestId('row-3')).toBeInTheDocument();
    });

    it('should apply conditional className via rowProps function', () => {
        render(
            <DataTable<TestData>
                columns={columns}
                data={data}
                primaryKey="id"
                rowProps={({ data: rowData }) => ({
                    'data-testid': 'conditional-row',
                    'className': rowData.age >= 30 ? 'senior' : 'junior',
                })}
            />,
        );

        const rows = screen.getAllByTestId('conditional-row');
        expect(rows).toHaveLength(3);
        // Alice (30) and Charlie (35) are senior, Bob (25) is junior
        expect(rows[0]).toHaveClass('senior'); // Alice
        expect(rows[1]).toHaveClass('junior'); // Bob
        expect(rows[2]).toHaveClass('senior'); // Charlie
    });

    it('should render both before and after custom cells', () => {
        render(
            <DataTable
                columns={columns}
                data={data}
                primaryKey="id"
                renderRow={({ id, render: renderCells }) => (
                    <TableRow key={id}>
                        {renderCells({
                            before: (
                                <TableCell data-testid={`before-${id}`}>
                                    {`before-${id}`}
                                </TableCell>
                            ),
                            after: (
                                <TableCell data-testid={`after-${id}`}>
                                    {`after-${id}`}
                                </TableCell>
                            ),
                        })}
                    </TableRow>
                )}
            />,
        );

        const beforeItems = screen.getAllByTestId(/before-/);
        expect(beforeItems).toHaveLength(3);
        beforeItems.forEach((item) => {
            expect(item).toBeVisible();
        });

        const afterItems = screen.getAllByTestId(/after-/);
        expect(afterItems).toHaveLength(3);
        afterItems.forEach((item) => {
            expect(item).toBeVisible();
        });
    });

    it('should render expandable rows with children visible by default', () => {
        render(
            <DataTable
                isStructured
                columns={columns}
                data={structuredData}
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Parent')).toBeInTheDocument();
        expect(screen.getByText('Child')).toBeInTheDocument();
    });

    it('should not reset expansion state when data reference changes', async () => {
        // Regression: useEffect with [data] was calling toggleAllRowsExpanded on every data change,
        // reverting any manual collapse done by the user.
        const user = userEvent.setup();
        const { rerender } = render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={structuredData}
                primaryKey="id"
            />,
        );

        // Collapse the parent row
        await user.click(screen.getByText('Parent'));
        expect(screen.queryByText('Child')).not.toBeInTheDocument();

        // Simulate a data reference change with same content (e.g. re-fetch, filter)
        rerender(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={[...structuredData]}
                primaryKey="id"
            />,
        );

        // Expansion state must be preserved — child must remain hidden
        expect(screen.queryByText('Child')).not.toBeInTheDocument();
    });

    it('should expand only specified rows via defaultExpandedRows', () => {
        const multiParentData: TestData[] = [
            { id: '1', name: 'Parent A', age: 50, subRows: [{ id: '1.1', name: 'Child A', age: 10 }] },
            { id: '2', name: 'Parent B', age: 60, subRows: [{ id: '2.1', name: 'Child B', age: 20 }] },
        ];

        render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={multiParentData}
                defaultExpandedRows={['1']}
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Child A')).toBeInTheDocument();
        expect(screen.queryByText('Child B')).not.toBeInTheDocument();
    });

    it('should respect controlled expandedRows prop', () => {
        const multiParentData: TestData[] = [
            { id: '1', name: 'Parent A', age: 50, subRows: [{ id: '1.1', name: 'Child A', age: 10 }] },
            { id: '2', name: 'Parent B', age: 60, subRows: [{ id: '2.1', name: 'Child B', age: 20 }] },
        ];

        const { rerender } = render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={multiParentData}
                expandedRows={['1']}
                primaryKey="id"
                onExpandChange={() => { }}
            />,
        );

        expect(screen.getByText('Child A')).toBeInTheDocument();
        expect(screen.queryByText('Child B')).not.toBeInTheDocument();

        // Parent updates controlled state to expand second parent
        rerender(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={multiParentData}
                expandedRows={['2']}
                primaryKey="id"
                onExpandChange={() => { }}
            />,
        );

        expect(screen.queryByText('Child A')).not.toBeInTheDocument();
        expect(screen.getByText('Child B')).toBeInTheDocument();
    });

    it('should call onExpandChange when a row is toggled', async () => {
        const onExpandChange = vi.fn();
        const user = userEvent.setup();

        render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={structuredData}
                primaryKey="id"
                onExpandChange={onExpandChange}
            />,
        );

        await user.click(screen.getByText('Parent'));
        // When collapsing parent "1", TanStack transitions from `true` (all expanded) to an explicit
        // record; child "1.1" remains listed as expanded in the record even though it is hidden.
        expect(onExpandChange).toHaveBeenCalledWith(['1.1']);
    });

    it('should toggle row when clicking on the expandable node', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={structuredData}
                primaryKey="id"
            />,
        );

        await user.click(screen.getByText('Parent'));
        expect(screen.queryByText('Child')).not.toBeInTheDocument();

        await user.click(screen.getByText('Parent'));
        expect(screen.getByText('Child')).toBeInTheDocument();
    });

    it('should apply column width when specified', () => {
        const columnsWithWidth = [
            {
                key: 'name',
                label: 'Name',
                width: '200px',
                ...stringColumn((row: TestData) => row.name),
            },
            {
                key: 'age',
                label: 'Age',
                ...numberColumn((row: TestData) => row.age),
            },
        ] as const;

        render(
            <DataTable<TestData>
                columns={columnsWithWidth}
                data={data}
                primaryKey="id"
            />,
        );

        const nameHeader = screen.getByText('Name').closest('th');
        expect(nameHeader).toHaveStyle({ width: '200px' });

        const aliceCell = screen.getByText('Alice').closest('td');
        expect(aliceCell).toHaveStyle({ width: '200px' });
    });

    it('should not set width style when width is undefined', () => {
        render(
            <DataTable<TestData>
                columns={columns}
                data={data}
                primaryKey="id"
            />,
        );

        const nameHeader = screen.getByText('Name').closest('th');
        expect(nameHeader).not.toHaveStyle({ width: '200px' });
    });

    it('should apply cellProps to regular cells', () => {
        const columnsWithCellProps = [
            {
                key: 'name',
                label: 'Name',
                cellProps: { 'data-testid': 'test-cell', 'className': 'custom-class' },
                ...stringColumn((row: TestData) => row.name),
            },
            {
                key: 'age',
                label: 'Age',
                ...numberColumn((row: TestData) => row.age),
            },
        ] as const;

        render(
            <DataTable<TestData>
                columns={columnsWithCellProps}
                data={data}
                primaryKey="id"
            />,
        );

        const nameCells = screen.getAllByTestId('test-cell');
        expect(nameCells).toHaveLength(data.length);
        nameCells.forEach((cell) => {
            expect(cell).toHaveClass('custom-class');
        });
    });

    it('should apply cellProps to structured cells', () => {
        const columnsWithCellProps = [
            {
                key: 'name',
                label: 'Name',
                cellProps: { 'data-testid': 'name-cell' },
                ...stringColumn((row: TestData) => row.name),
            },
            {
                key: 'age',
                label: 'Age',
                ...numberColumn((row: TestData) => row.age),
            },
        ] as const;

        render(
            <DataTable
                isStructured
                columns={columnsWithCellProps}
                data={structuredData}
                primaryKey="id"
            />,
        );

        const nameCells = screen.getAllByTestId('name-cell');
        expect(nameCells.length).toBeGreaterThan(0);
    });

    it('should apply cellProps function to regular cells per row', () => {
        const columnsWithFnCellProps = [
            {
                key: 'name',
                label: 'Name',
                cellProps: ({ data: cellData }: { data: TestData }) => ({
                    'data-testid': 'fn-cell',
                    'className': cellData.age >= 30 ? 'senior' : 'junior',
                }),
                ...stringColumn((row: TestData) => row.name),
            },
            {
                key: 'age',
                label: 'Age',
                ...numberColumn((row: TestData) => row.age),
            },
        ] as const;

        render(
            <DataTable<TestData>
                columns={columnsWithFnCellProps}
                data={data}
                primaryKey="id"
            />,
        );

        const nameCells = screen.getAllByTestId('fn-cell');
        expect(nameCells).toHaveLength(data.length);
        // Alice (30) and Charlie (35) are senior, Bob (25) is junior
        expect(nameCells[0]).toHaveClass('senior'); // Alice
        expect(nameCells[1]).toHaveClass('junior'); // Bob
        expect(nameCells[2]).toHaveClass('senior'); // Charlie
    });

    it('should apply cellProps function to structured cells per row', () => {
        const columnsWithFnCellProps = [
            {
                key: 'name',
                label: 'Name',
                cellProps: ({ data: cellData }: { data: TestData }) => ({ 'data-testid': `name-cell-${cellData.id}` }),
                ...stringColumn((row: TestData) => row.name),
            },
            {
                key: 'age',
                label: 'Age',
                ...numberColumn((row: TestData) => row.age),
            },
        ] as const;

        render(
            <DataTable
                isStructured
                columns={columnsWithFnCellProps}
                data={structuredData}
                primaryKey="id"
            />,
        );

        expect(screen.getByTestId('name-cell-1')).toBeInTheDocument();
        expect(screen.getByTestId('name-cell-1.1')).toBeInTheDocument();
    });

    it('should display controlled selection from selection prop', () => {
        render(
            <DataTable<TestData>
                enableSelection
                columns={columns}
                data={data}
                primaryKey="id"
                selection={['1', '2']}
                onChangeSelection={() => { }}
            />,
        );

        const checkboxes = screen.getAllByRole('checkbox');
        expect(checkboxes[0]).toHaveAccessibleName('Select all rows');
        expect(checkboxes[1]).toHaveAccessibleName('Select row');
        expect(checkboxes[1]).toBeChecked();
        expect(checkboxes[2]).toBeChecked();
        expect(checkboxes[3]).not.toBeChecked();
    });

    it('should translate the selection checkboxes and keep the pagination labels', () => {
        render(
            <DataTable<TestData>
                enablePagination
                enableSelection
                columns={columns}
                data={data}
                i18n={{ itemsPerPage: 'Lignes', of: 'sur', selectRow: 'Sélectionner la ligne', selectAllRows: 'Tout sélectionner' }}
                primaryKey="id"
            />,
        );

        expect(screen.getByRole('checkbox', { name: 'Tout sélectionner' })).toBeInTheDocument();
        expect(screen.getAllByRole('checkbox', { name: 'Sélectionner la ligne' })).toHaveLength(data.length);
        expect(screen.getByText('Lignes')).toBeInTheDocument();
    });

    it('should translate the selection checkboxes without pagination', () => {
        render(
            <DataTable<TestData>
                enableSelection
                columns={columns}
                data={data}
                enablePagination={false}
                i18n={{ selectRow: 'Sélectionner la ligne', selectAllRows: 'Tout sélectionner' }}
                primaryKey="id"
            />,
        );

        expect(screen.getByRole('checkbox', { name: 'Tout sélectionner' })).toBeInTheDocument();
        expect(screen.getAllByRole('checkbox', { name: 'Sélectionner la ligne' })).toHaveLength(data.length);
    });

    it('should keep the default pagination labels when i18n holds only the selection labels', () => {
        render(
            <DataTable<TestData>
                enableSelection
                columns={columns}
                data={data}
                i18n={{ selectRow: 'Sélectionner la ligne' }}
                primaryKey="id"
            />,
        );

        expect(screen.getAllByRole('checkbox', { name: 'Sélectionner la ligne' })).toHaveLength(data.length);
        expect(screen.getByText('Items')).toBeInTheDocument();
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent(/^\d+-\d+ of \d+$/);
    });

    it('should call onChangeSelection when selection changes in controlled mode', async () => {
        const onChangeSelection = vi.fn();
        const user = userEvent.setup();

        render(
            <DataTable<TestData>
                enableSelection
                columns={columns}
                data={data}
                primaryKey="id"
                selection={[]}
                onChangeSelection={onChangeSelection}
            />,
        );

        const firstRowCheckbox = screen.getAllByRole('checkbox')[1];
        await user.click(firstRowCheckbox);

        expect(onChangeSelection).toHaveBeenCalledWith(['1']);
    });

    it('should respect controlled sortBy and sortDirection', () => {
        // In controlled mode, the component assumes that the data is already sorted.
        const sortedData = [...data].sort((a, b) => b.name.localeCompare(a.name));

        render(
            <DataTable<TestData>
                enableSorting
                columns={sortableColumns}
                data={sortedData}
                primaryKey="id"
                sortBy="name"
                sortDirection="descending"
                onSortChange={() => { }}
            />,
        );

        const rows = screen.getAllByRole('row');
        expect(within(rows[1]).getByText('Charlie')).toBeInTheDocument();
        expect(within(rows[2]).getByText('Bob')).toBeInTheDocument();
        expect(within(rows[3]).getByText('Alice')).toBeInTheDocument();
    });

    it('should set `aria-sort` on the sorted header only', () => {
        render(
            <DataTable<TestData>
                enableSorting
                columns={sortableColumns}
                data={data}
                primaryKey="id"
                sortBy="name"
                sortDirection="descending"
                onSortChange={() => { }}
            />,
        );

        const sortedHeaders = screen.getAllByRole('columnheader').filter(header => header.hasAttribute('aria-sort'));
        expect(sortedHeaders).toHaveLength(1);
        expect(sortedHeaders[0]).toHaveAttribute('aria-sort', 'descending');
        expect(sortedHeaders[0]).toHaveTextContent('Name');
    });

    it('should respect controlled pagination', () => {
        // Controlled (server-side) pagination: the caller provides only the current page's items.
        // With manualPagination=true TanStack renders data as-is without client-side slicing.
        const page2Data = [data[1]]; // Only Bob, the single item for page 2
        render(
            <DataTable<TestData>
                enablePagination
                columns={columns}
                currentPage={2}
                data={page2Data}
                itemsPerPage={1}
                itemsPerPageOptions={[1, 5, 10]}
                primaryKey="id"
                totalItems={3}
                onItemsPerPageChange={() => { }}
                onPageChange={() => { }}
            />,
        );

        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.queryByText('Alice')).not.toBeInTheDocument();
        expect(screen.queryByText('Charlie')).not.toBeInTheDocument();
    });

    it('should display server-side page data without client-side slicing on page 2', () => {
        // Regression test: when currentPage=2 and data contains only the 5 items returned by the server
        // for that page, all 5 items should be visible (not sliced to an empty set by TanStack).
        const serverPage2Data: TestData[] = [
            { id: '6', name: 'Frank', age: 28 },
            { id: '7', name: 'Grace', age: 33 },
            { id: '8', name: 'Hank', age: 41 },
            { id: '9', name: 'Ivy', age: 22 },
            { id: '10', name: 'Jack', age: 37 },
        ];

        render(
            <DataTable<TestData>
                enablePagination
                columns={columns}
                currentPage={2}
                data={serverPage2Data}
                itemsPerPage={5}
                itemsPerPageOptions={[5, 10]}
                primaryKey="id"
                totalItems={10}
                onItemsPerPageChange={() => { }}
                onPageChange={() => { }}
            />,
        );

        expect(screen.getByText('Frank')).toBeInTheDocument();
        expect(screen.getByText('Grace')).toBeInTheDocument();
        expect(screen.getByText('Hank')).toBeInTheDocument();
        expect(screen.getByText('Ivy')).toBeInTheDocument();
        expect(screen.getByText('Jack')).toBeInTheDocument();
    });

    it('should allow custom attributes to the Pagination component', () => {
        render(
            <DataTable<TestData>
                enablePagination
                columns={columns}
                data={data}
                itemsPerPageOptions={[5, 10]}
                paginationProps={{ 'data-testid': 'custom-pagination' }}
                primaryKey="id"
            />,
        );

        expect(screen.getByTestId('custom-pagination')).toBeInTheDocument();
    });

    it('should show nested subRows when parent is expanded', () => {
        const nestedData: TestData[] = [
            {
                id: '1',
                name: 'Level1',
                age: 50,
                subRows: [
                    {
                        id: '1.1',
                        name: 'Level2',
                        age: 25,
                        subRows: [{ id: '1.1.1', name: 'Level3', age: 5 }],
                    },
                ],
            },
        ];

        render(
            <DataTable<TestData>
                isStructured
                columns={columns}
                data={nestedData}
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Level1')).toBeInTheDocument();
        expect(screen.getByText('Level2')).toBeInTheDocument();
        expect(screen.getByText('Level3')).toBeInTheDocument();
    });

    it('should use totalItems for server-side pagination', () => {
        const firstPageData = [data[0]];

        render(
            <DataTable<TestData>
                enablePagination
                columns={columns}
                currentPage={1}
                data={firstPageData}
                itemsPerPage={1}
                itemsPerPageOptions={[1, 5, 10]}
                primaryKey="id"
                totalItems={100}
                onItemsPerPageChange={() => { }}
                onPageChange={() => { }}
            />,
        );

        expect(screen.getByText('1-1 of 100')).toBeInTheDocument();
    });
});

describe('DataTable sorting feature', () => {
    it('should sort data when header is clicked', async () => {
        const user = userEvent.setup();
        render(
            <DataTable
                enableSorting
                columns={sortableColumns}
                data={data}
                primaryKey="id"
            />,
        );

        const ageHeader = screen.getByText('Age');

        // Click to sort descending by age (Charlie: 35, Alice: 30, Bob: 25)
        await user.click(ageHeader);

        await waitFor(() => {
            const rows = screen.getAllByRole('row');
            expect(within(rows[1]).getByText('Charlie')).toBeVisible();
            expect(within(rows[2]).getByText('Alice')).toBeVisible();
            expect(within(rows[3]).getByText('Bob')).toBeVisible();
        });

        // Click again to sort ascending (Bob: 25, Alice: 30, Charlie: 35)
        await user.click(ageHeader);

        await waitFor(() => {
            const rows = screen.getAllByRole('row');
            expect(within(rows[1]).getByText('Bob')).toBeVisible();
            expect(within(rows[2]).getByText('Alice')).toBeVisible();
            expect(within(rows[3]).getByText('Charlie')).toBeVisible();
        });
    });

    it('should use defaultSortBy', () => {
        render(
            <DataTable
                enableSorting
                columns={sortableColumns}
                data={data}
                defaultSortBy="name"
                defaultSortDirection="descending"
                primaryKey="id"
            />,
        );
        const rows = screen.getAllByRole('row');
        expect(within(rows[1]).getByText('Charlie')).toBeVisible();
        expect(within(rows[2]).getByText('Bob')).toBeVisible();
        expect(within(rows[3]).getByText('Alice')).toBeVisible();
    });

    it('should respect controlled sorting and not re-sort server-sorted data', () => {
        // Server returns data already sorted descending by age; TanStack must not re-sort locally.
        const serverSortedData: TestData[] = [
            { id: '3', name: 'Charlie', age: 35 },
            { id: '1', name: 'Alice', age: 30 },
            { id: '2', name: 'Bob', age: 25 },
        ];

        render(
            <DataTable<TestData>
                enableSorting
                columns={sortableColumns}
                data={serverSortedData}
                primaryKey="id"
                sortBy="age"
                sortDirection="descending"
                onSortChange={() => { }}
            />,
        );

        const rows = screen.getAllByRole('row');
        expect(within(rows[1]).getByText('Charlie')).toBeVisible();
        expect(within(rows[2]).getByText('Alice')).toBeVisible();
        expect(within(rows[3]).getByText('Bob')).toBeVisible();
    });

    it('should call onSortChange and not mutate order when controlled', async () => {
        const onSortChange = vi.fn();
        const user = userEvent.setup();

        // Server returns data in a fixed order; clicking a header must fire onSortChange only.
        render(
            <DataTable<TestData>
                enableSorting
                columns={sortableColumns}
                data={data}
                primaryKey="id"
                sortBy="name"
                sortDirection="ascending"
                onSortChange={onSortChange}
            />,
        );

        await user.click(screen.getByText('Age'));

        expect(onSortChange).toHaveBeenCalledWith('age', expect.any(String));

        // Order must remain unchanged (server hasn't responded yet)
        const rows = screen.getAllByRole('row');
        expect(within(rows[1]).getByText('Alice')).toBeVisible();
        expect(within(rows[2]).getByText('Bob')).toBeVisible();
        expect(within(rows[3]).getByText('Charlie')).toBeVisible();
    });
});

describe('DataTable selection feature', () => {
    it('should handle row selection', async () => {
        const onChangeSelection = vi.fn();
        const user = userEvent.setup();

        render(
            <DataTable
                enableSelection
                columns={columns}
                data={data}
                primaryKey="id"
                onChangeSelection={onChangeSelection}
            />,
        );

        // The index of the first row checkbox is index 1, as 0 is the header
        const firstRowCheckbox = screen.getAllByRole('checkbox')[1];
        await user.click(firstRowCheckbox);

        expect(onChangeSelection).toHaveBeenCalledWith(['1']);
    });

    it('should handle select all', async () => {
        const onChangeSelection = vi.fn();
        const user = userEvent.setup();

        render(
            <DataTable
                enableSelection
                columns={columns}
                data={data}
                primaryKey="id"
                onChangeSelection={onChangeSelection}
            />,
        );

        const selectAllCheckbox = screen.getAllByRole('checkbox')[0];
        await user.click(selectAllCheckbox);

        expect(onChangeSelection).toHaveBeenCalledWith(expect.arrayContaining(['1', '2', '3']));
    });
});

describe('DataTable pagination feature', () => {
    it('should paginate data', async () => {
        const user = userEvent.setup();
        render(
            <DataTable
                enablePagination
                columns={columns}
                data={data}
                defaultItemsPerPage={1}
                itemsPerPageOptions={[1, 5, 10]}
                primaryKey="id"
            />,
        );

        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.queryByText('Bob')).not.toBeInTheDocument();

        await user.click(screen.getByTestId('pagination-button-next-page'));

        await waitFor(() => {
            expect(screen.queryByText('Alice')).not.toBeInTheDocument();
            expect(screen.getByText('Bob')).toBeInTheDocument();
        });
    });
});

describe('DataTable custom cells', () => {
    it('should measure width from first row for header alignment', () => {
        render(
            <DataTable<StatusBarData>
                columns={statusBarColumns}
                data={statusBarData}
                primaryKey="id"
                renderRow={({ id, render: renderCells }) => (
                    <TableRow key={id}>
                        {renderCells({
                            before: <TableCellStatus color="success">test</TableCellStatus>,
                        })}
                    </TableRow>
                )}
            />,
        );

        // Header cells for custom columns should have padding: 0
        const headerRow = screen.getAllByRole('row')[0];
        const firstHeadCell = within(headerRow).getAllByRole('columnheader')[0];
        expect(firstHeadCell).toHaveStyle({ padding: '0' });
    });
});

describe('DataTable search', () => {
    it('should not render a search field by default', () => {
        render(
            <DataTable<TestData>
                columns={columns}
                data={data}
                primaryKey="id"
            />,
        );

        expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    });

    it('should filter rows on the searchable columns, ignoring case', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'ALI');

        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.queryByText('Bob')).not.toBeInTheDocument();
        expect(screen.queryByText('Charlie')).not.toBeInTheDocument();
    });

    it('should ignore columns left out of searchColumns', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        // 25 is the age of Bob, but the age column is not searchable
        await user.type(screen.getByRole('searchbox'), '25');

        expect(screen.queryByText('Bob')).not.toBeInTheDocument();
    });

    it('should report the query through onSearchChange', async () => {
        const user = userEvent.setup();
        const onSearchChange = vi.fn();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
                searchValue=""
                onSearchChange={onSearchChange}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'a');

        expect(onSearchChange).toHaveBeenCalledWith('a');
    });

    it('should restore every row when the search field is cleared', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'alice');
        expect(screen.queryByText('Bob')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Reset' }));

        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.getByRole('searchbox')).toHaveValue('');
    });

    it('should honour a controlled searchValue', () => {
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
                searchValue="bob"
                onSearchChange={() => { }}
            />,
        );

        expect(screen.getByRole('searchbox')).toHaveValue('bob');
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.queryByText('Alice')).not.toBeInTheDocument();
    });

    it('should not filter anything when searchColumns is omitted (server-side search)', () => {
        // No searchColumns: the consumer already filtered `data`, the table must render it as-is
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchInputProps={{ 'aria-label': 'Search' }}
                searchValue="nothing matches this"
                onSearchChange={() => { }}
            />,
        );

        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.getByText('Charlie')).toBeInTheDocument();
    });

    it('should keep the search field mounted when data is empty', () => {
        // Regression: a server-side query with no result used to unmount the whole component,
        // leaving the user unable to clear their own query
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={[]}
                primaryKey="id"
                searchInputProps={{ 'aria-label': 'Search' }}
                searchValue="no result"
                onSearchChange={() => { }}
            />,
        );

        expect(screen.getByRole('searchbox')).toHaveValue('no result');
    });

    it('should go back to the first page and recount when the query changes', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enablePagination
                enableSearch
                columns={columns}
                data={data}
                defaultCurrentPage={2}
                defaultItemsPerPage={1}
                itemsPerPageOptions={[1, 5]}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        expect(screen.getByText('Bob')).toBeInTheDocument();

        // Alice and Charlie match, Bob does not
        await user.type(screen.getByRole('searchbox'), 'a');

        expect(screen.getByText('Alice')).toBeInTheDocument();
        expect(screen.queryByText('Bob')).not.toBeInTheDocument();
        expect(screen.getByText('1-1 of 2')).toBeInTheDocument();
    });

    it('should keep the ancestors of a matching nested row visible', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                isStructured
                enableSearch
                columns={columns}
                data={structuredData}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'child');

        expect(screen.getByText('Child')).toBeInTheDocument();
        expect(screen.getByText('Parent')).toBeInTheDocument();
    });

    it('should keep a row selected after it has been filtered out of view', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                enableSelection
                columns={columns}
                data={data}
                defaultSelection={['2']}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'alice');
        expect(screen.queryByText('Bob')).not.toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Reset' }));

        // The index of the first row checkbox is index 1, as 0 is the header
        expect(screen.getAllByRole('checkbox')[2]).toBeChecked();
    });

    it('should allow custom attributes on the SearchInput', () => {
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search', 'placeholder': 'Find a user', 'className': 'custom-search' }}
            />,
        );

        expect(screen.getByPlaceholderText('Find a user')).toBeInTheDocument();
        expect(screen.getByRole('search')).toHaveClass('custom-search');
    });

    it('should seed the query with defaultSearchValue', () => {
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                defaultSearchValue="bob"
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        expect(screen.getByRole('searchbox')).toHaveValue('bob');
        expect(screen.getByText('Bob')).toBeInTheDocument();
        expect(screen.queryByText('Alice')).not.toBeInTheDocument();
    });

    it('should show the no-results message only once a query matches nothing', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        await user.type(screen.getByRole('searchbox'), 'zzz');

        expect(screen.getByRole('status')).toHaveTextContent('No results found.');
        expect(screen.queryByText(/of 0/)).not.toBeInTheDocument();
    });

    it('should translate the no-results message', async () => {
        const user = userEvent.setup();
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={data}
                i18n={{ noResults: 'Aucun résultat' }}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'zzz');

        expect(screen.getByRole('status')).toHaveTextContent('Aucun résultat');
    });

    it('should not show the no-results message when data is empty without a query', () => {
        render(
            <DataTable<TestData>
                enableSearch
                columns={columns}
                data={[]}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
            />,
        );

        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('should warn once when the table filters but the consumer paginates', async () => {
        const user = userEvent.setup();
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        render(
            <DataTable<TestData>
                enablePagination
                enableSearch
                columns={columns}
                currentPage={1}
                data={data}
                primaryKey="id"
                searchColumns={['name']}
                searchInputProps={{ 'aria-label': 'Search' }}
                totalItems={300}
                onPageChange={() => {}}
            />,
        );

        await user.type(screen.getByRole('searchbox'), 'alice');

        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain('but you paginate them');
        warn.mockRestore();
    });

    it('should warn once when the consumer filters but the table paginates', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        render(
            <DataTable<TestData>
                enablePagination
                enableSearch
                columns={columns}
                data={data}
                primaryKey="id"
                searchInputProps={{ 'aria-label': 'Search' }}
                searchValue="alice"
                onSearchChange={() => {}}
            />,
        );

        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain('but the table paginates them');
        warn.mockRestore();
    });
});

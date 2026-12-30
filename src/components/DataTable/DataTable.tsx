import {
    getCoreRowModel,
    getExpandedRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from '@tanstack/react-table';
import React, { useCallback, useLayoutEffect, useMemo, useRef } from 'react';

import { useCustomCells, useExpansion, usePagination, useSelection, useSorting } from './hooks';
import { createTableColumns } from './shared';
import { renderCell, renderHeadCell } from './utils';
import { Button, Checkbox, Loader } from '~/components';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeadCell,
    TableRow,
    TableStructuredCell,
} from '~/components/DataTable';
import { Pagination } from '~/components/Pagination';
import { toNodeArray } from '~/utils/helpers';

import type { DataTableProps, RenderOptions } from './DataTable.types';
import type { Row } from '@tanstack/react-table';
import type { ButtonProps } from '~/components/Button/Button.types';

import styles from './DataTable.module.scss';

// Styles for custom column headers (no padding to match measured cell widths)
const CUSTOM_HEADER_STYLE = { padding: 0 };

// When the last page of sub-rows loads, the button goes away: it gives the focus to the row above it
const LoadMoreButton = ({ label, onClick }: Pick<ButtonProps, 'label' | 'onClick'>) => {
    const ref = useRef<HTMLButtonElement>(null);
    useLayoutEffect(() => {
        const row = ref.current?.closest('tr');
        return () => {
            if (row?.contains(document.activeElement)) {
                (row.previousElementSibling as HTMLElement | null)?.focus();
            }
        };
    }, []);
    return <Button label={label} ref={ref} variant="ghost" onClick={onClick}/>;
};

export const DataTable = <T extends NonNullable<unknown>>({
    className,
    data,
    columns,
    primaryKey,
    isStructured,
    enableSelection = false,
    selection,
    onChangeSelection,
    enableSorting = !isStructured,
    sortBy,
    sortDirection,
    onSortChange,
    defaultSortBy,
    defaultSortDirection = 'ascending',
    defaultSelection = [],
    expandedRows,
    defaultExpandedRows,
    onExpandChange,
    canExpand,
    hasMoreSubRows,
    onLoadMoreSubRows,
    renderRow,
    customColumnLabels,
    onClickTableHeadCell,
    selectionCellProps,
    // Pagination props
    enablePagination = !isStructured,
    currentPage,
    itemsPerPage,
    itemsPerPageOptions = [5, 10, 25],
    defaultCurrentPage = 1,
    defaultItemsPerPage = itemsPerPageOptions[0],
    onPageChange,
    onItemsPerPageChange,
    totalItems,
    i18n,
    paginationProps,
    rowProps,
    ...props
}: DataTableProps<T>) => {
    const { expanded, handleExpandedChange } = useExpansion({
        expandedRows,
        // Rows whose sub-rows load when they open start closed
        defaultExpandedRows: defaultExpandedRows ?? (isStructured && !canExpand ? true : undefined),
        onExpandChange,
    });

    const {
        customBeforeCount,
        customAfterCount,
        customHeaderWidths,
        registerCustomCellCounts,
        withCustomCellObserver,
    } = useCustomCells({
        data,
        primaryKey,
        renderRow,
    });

    const { sorting, isSortingControlled, handleSortingChange } = useSorting<T>({
        sortBy,
        sortDirection,
        defaultSortBy,
        defaultSortDirection,
        onSortChange,
    });

    const { rowSelection, handleRowSelectionChange } = useSelection({
        selection,
        defaultSelection,
        onChangeSelection,
    });

    const { pagination, isPaginationControlled, handlePaginationChange } = usePagination({
        currentPage,
        itemsPerPage,
        defaultCurrentPage,
        defaultItemsPerPage,
        onPageChange,
        onItemsPerPageChange,
        totalItems,
    });

    const tableColumns = useMemo(() => createTableColumns(columns), [columns]);

    const table = useReactTable({
        data,
        columns: tableColumns,
        state: {
            expanded,
            rowSelection,
            sorting,
            ...(enablePagination && { pagination }),
        },
        onSortingChange: handleSortingChange,
        onExpandedChange: handleExpandedChange,
        onRowSelectionChange: handleRowSelectionChange,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
        manualSorting: isSortingControlled,
        getExpandedRowModel: getExpandedRowModel(),
        getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
        manualPagination: isPaginationControlled,
        rowCount: isPaginationControlled ? totalItems : undefined,
        // Enables hierarchical/structured table rendering by allowing TanStack to access nested subRows
        getSubRows: (row: T) => (row as T & { subRows?: T[] }).subRows,
        getRowCanExpand: canExpand && (row => row.subRows.length > 0 || canExpand(row.original)),
        onPaginationChange: enablePagination ? handlePaginationChange : undefined,
        enableSorting,
        // UX decision: Toggle between asc/desc only, no unsorted state to prevent user confusion
        enableSortingRemoval: false,
        enableRowSelection: enableSelection,
        getRowId: (row: T) => String(row[primaryKey]),
    });

    const renderRowContent = useCallback(
        (row: Row<T>, options?: RenderOptions) => {
            const beforeCells = toNodeArray(options?.before);
            const afterCells = toNodeArray(options?.after);
            registerCustomCellCounts(beforeCells.length, afterCells.length);

            return (
                <>
                    {beforeCells.map((cell, i) => (
                        <React.Fragment key={(cell as React.ReactElement).key}>
                            {withCustomCellObserver(cell, row.index, 'before', i)}
                        </React.Fragment>
                    ))}

                    {enableSelection && (
                        <TableCell width="auto" {...selectionCellProps}>
                            <Checkbox
                                aria-label={i18n?.selectRow || 'Select row'}
                                checked={row.getIsSelected()}
                                onChange={row.getToggleSelectedHandler()}
                            />
                        </TableCell>
                    )}
                    {renderCell({
                        row,
                        isStructured,
                    })}

                    {afterCells.map((cell, i) => (
                        <React.Fragment key={(cell as React.ReactElement).key}>
                            {withCustomCellObserver(cell, row.index, 'after', i)}
                        </React.Fragment>
                    ))}
                </>
            );
        },
        [enableSelection, isStructured, registerCustomCellCounts, selectionCellProps, i18n?.selectRow, withCustomCellObserver],
    );

    const renderRowWithCustomization = useCallback(
        (row: Row<T>) => {
            const render = (options?: RenderOptions) => renderRowContent(row, options);

            const rowContext = {
                id: row.id,
                data: row.original,
                meta: {
                    index: row.index,
                    isSelected: row.getIsSelected(),
                    isExpanded: row.getIsExpanded(),
                },
            };

            if (renderRow) {
                return renderRow({
                    ...rowContext,
                    render,
                });
            }

            return (
                <TableRow
                    aria-selected={row.getIsSelected() || undefined}
                    key={row.id}
                    {...(typeof rowProps === 'function' ? rowProps(rowContext) : rowProps)}
                >
                    {render()}
                </TableRow>
            );
        },
        [renderRow, renderRowContent, rowProps],
    );

    const columnCount = customBeforeCount + (enableSelection ? 1 : 0) + table.getVisibleLeafColumns().length + customAfterCount;
    // A row that is not data, under the sub-rows of `parent`: no checkbox, and out of the selection
    const renderSubRowsRow = (parent: Row<T>, key: string, content: React.ReactNode) => (
        <TableRow key={`${parent.id}-${key}`} tabIndex={-1}>
            <TableStructuredCell colSpan={columnCount} depth={parent.depth + 1}>{content}</TableStructuredCell>
        </TableRow>
    );

    // The data rows, with a loader under an open row whose sub-rows are not loaded (`originalSubRows` is
    // what `getSubRows` returned), and a "Show more" row after the last loaded sub-row of a row that has more
    const rows = table.getRowModel().rows;
    const renderBodyRows = () => rows.flatMap((row, i) => {
        const isOpen = row.getIsExpanded() && row.getCanExpand();
        // This row and its parents whose last loaded sub-row this row is, deepest first
        const nextDepth = rows[i + 1]?.depth ?? 0;
        const endingRows = [row, ...row.getParentRows().reverse()].filter(ending => ending.depth >= nextDepth);
        return [
            renderRowWithCustomization(row),
            isOpen && row.originalSubRows === undefined
            && renderSubRowsRow(row, 'loading', <Loader i18n={{ loadingLabel: i18n?.loadingRowsLabel }} size="small"/>),
            ...endingRows
                .filter(ending => ending.getIsExpanded() && ending.originalSubRows && hasMoreSubRows?.(ending.original))
                .map(ending => renderSubRowsRow(ending, 'more', (
                    <LoadMoreButton label={i18n?.loadMoreRows || 'Show more'} onClick={() => onLoadMoreSubRows?.(ending.original)}/>
                ))),
        ];
    });

    if (!data || !Array.isArray(data) || data.length === 0) {
        return null;
    }

    return (
        <>
            <Table className={className} {...props} data-moonstone="DataTable">
                <TableHead>
                    {table.getHeaderGroups().map(headerGroup => (
                        <TableRow key={headerGroup.id} type="head">
                            {/* Custom "before" column headers */}
                            {Array.from({ length: customBeforeCount }, (_, i) => (
                                <TableHeadCell
                                    key={`custom-before-header-${i}`}
                                    style={CUSTOM_HEADER_STYLE}
                                    width={customHeaderWidths.before[i]}
                                >
                                    {customColumnLabels?.before?.[i] && <span className={styles.dataTable_hiddenLabel}>{customColumnLabels.before[i]}</span>}
                                </TableHeadCell>
                            ))}

                            {/* Selection header */}
                            {enableSelection && (
                                <TableHeadCell width="auto" {...selectionCellProps}>
                                    <span className={styles.dataTable_hiddenLabel}>{i18n?.selectionColumnLabel || 'Selection'}</span>
                                    <Checkbox
                                        aria-label={i18n?.selectAllRows || 'Select all rows'}
                                        checked={table.getIsAllRowsSelected()}
                                        indeterminate={table.getIsSomeRowsSelected()}
                                        onChange={table.getToggleAllRowsSelectedHandler()}
                                    />
                                </TableHeadCell>
                            )}

                            {/* Data column headers */}
                            {renderHeadCell({
                                headerGroup,
                                enableSorting,
                                isStructured,
                                onClickTableHeadCell,
                            })}

                            {/* Custom "after" column headers */}
                            {Array.from({ length: customAfterCount }, (_, i) => (
                                <TableHeadCell
                                    key={`custom-after-header-${i}`}
                                    style={CUSTOM_HEADER_STYLE}
                                    width={customHeaderWidths.after[i]}
                                >
                                    {customColumnLabels?.after?.[i] && <span className={styles.dataTable_hiddenLabel}>{customColumnLabels.after[i]}</span>}
                                </TableHeadCell>
                            ))}
                        </TableRow>
                    ))}
                </TableHead>
                <TableBody>
                    {renderBodyRows()}
                </TableBody>
            </Table>
            {enablePagination && (
                <Pagination
                    currentPage={table.getState().pagination.pageIndex + 1}
                    i18n={i18n}
                    itemsPerPage={table.getState().pagination.pageSize}
                    itemsPerPageOptions={itemsPerPageOptions}
                    totalOfItems={
                        isPaginationControlled && totalItems !== undefined
                            ? totalItems
                            : table.getPrePaginationRowModel().rows.length
                    }
                    onItemsPerPageChange={(size: number) => table.setPageSize(size)}
                    onPageChange={(page: number) => table.setPageIndex(page - 1)}
                    {...paginationProps}
                />
            )}
        </>
    );
};

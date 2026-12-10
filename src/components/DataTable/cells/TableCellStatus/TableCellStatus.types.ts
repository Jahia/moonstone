import React from 'react';

import type { TableCellProps } from '../TableCell';

export const tableCellStatusColors = ['success', 'warning', 'danger', 'dark', 'default', 'info'] as const;

export type TableCellStatusProps = Omit<TableCellProps, 'color' | 'children'> & {
    /**
     * Main status color.
     */
    color: typeof tableCellStatusColors[number];

    /**
     * Content of the status cell.
     */
    children: React.ReactNode;
};

import React, { useState } from 'react';

import { ColumnChooserPopup } from './ColumnChooserPopup';
import { Button } from '~/components/Button';
import { Popover } from '~/components/Popover';
import { Tooltip } from '~/components/Tooltip';
import { mergeHandlers } from '~/hooks';
import { ViewColumn } from '~/icons';
import { warnOnce } from '~/utils/warnOnce';

import type { ColumnChooserProps } from './ColumnChooser.types';

export const ColumnChooser: React.FC<ColumnChooserProps> = ({
    columns,
    resetColumns,
    visibleColumns,
    onVisibleColumnsChange,
    defaultVisibleColumns,
    isDisabled = false,
    i18n,
    className,
    ...props
}) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const [chosenColumns, setChosenColumns] = useState(defaultVisibleColumns);
    const openLabel = i18n?.openButton || 'Choose the columns';
    // Also while the button is disabled, so that a screen can disable it during a save
    const isOpen = anchorEl !== null;

    const uniqueColumns = columns.filter(({ key }, index) => columns.findIndex(column => column.key === key) === index);
    if (uniqueColumns.length < columns.length) {
        warnOnce('ColumnChooser.columns', 'ColumnChooser: give each column a unique key. Only the first of the columns with the same key is shown.');
    }

    return (
        <>
            <Tooltip label={openLabel}>
                <Button
                    aria-haspopup="dialog"
                    aria-label={openLabel}
                    {...mergeHandlers(props, {
                        onClick: (e: React.MouseEvent<HTMLElement>) => setAnchorEl(isOpen ? null : e.currentTarget),
                    })}
                    isDisabled={isDisabled || columns.length === 0}
                    aria-expanded={isOpen}
                    className={className}
                    data-moonstone="ColumnChooser"
                    icon={<ViewColumn/>}
                    variant="ghost"
                />
            </Tooltip>
            {isOpen && (
                <Popover anchorEl={anchorEl} title={openLabel} onClose={() => setAnchorEl(null)}>
                    <ColumnChooserPopup
                        columns={uniqueColumns}
                        i18n={i18n}
                        resetColumns={resetColumns}
                        visibleKeys={visibleColumns ?? chosenColumns ?? uniqueColumns.map(column => column.key)}
                        onChange={(keys) => {
                            setChosenColumns(keys);
                            onVisibleColumnsChange?.(keys);
                        }}
                    />
                </Popover>
            )}
        </>
    );
};

ColumnChooser.displayName = 'ColumnChooser';

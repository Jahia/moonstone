import React, { useId, useRef } from 'react';

import { ColumnChooserRow } from './ColumnChooserRow';
import { Typography } from '~/components/Typography';

import type { ColumnChooserColumn, ColumnChooserProps } from './ColumnChooser.types';

import styles from './ColumnChooser.module.scss';

type ColumnChooserPopupProps = Pick<ColumnChooserProps, 'columns' | 'i18n'> & {
    readonly visibleKeys: ReadonlyArray<string>;
    readonly onChange: (visibleKeys: string[]) => void;
};

export const ColumnChooserPopup = ({
    columns, visibleKeys, i18n, onChange,
}: ColumnChooserPopupProps) => {
    const baseId = useId();
    const focusedId = useRef('');

    // A saved choice can name a column that no longer exists
    const visibleColumns = [...new Set(visibleKeys)]
        .map(key => columns.find(column => column.key === key))
        .filter(Boolean);

    const toggle = (toggled: ColumnChooserColumn) => {
        const next = visibleColumns.includes(toggled)
            ? visibleColumns.filter(column => column !== toggled)
            : [...visibleColumns, toggled];
        onChange(next.map(column => column.key));
    };

    // A column that changes group gets a new checkbox, and the focus falls on the body.
    // Not in the handler of the change: the screen can apply it later, such as after a save
    const restoreFocus = () => {
        if (document.activeElement === document.body) {
            document.getElementById(focusedId.current)?.focus();
        }
    };

    const groups = [
        {
            id: `${baseId}-visible`,
            label: i18n?.visibleGroupLabel || 'Visible columns',
            columns: visibleColumns,
        },
        {
            id: `${baseId}-hidden`,
            label: i18n?.hiddenGroupLabel || 'Hidden columns',
            columns: columns.filter(column => !visibleColumns.includes(column)),
        },
    ].filter(group => group.columns.length > 0);

    return (
        <div
            className={styles.columnChooser_groups}
            onFocus={(e) => {
                focusedId.current = e.target.id;
            }}
        >
            {groups.map(group => (
                <div key={group.id}>
                    <Typography component="h5" id={group.id} variant="caption" weight="bold">{group.label}</Typography>
                    <ul aria-labelledby={group.id} className={styles.columnChooser_list}>
                        {group.columns.map(column => (
                            <ColumnChooserRow
                                isVisible={visibleColumns.includes(column)}
                                column={column}
                                id={`${baseId}-column-${column.key}`}
                                key={column.key}
                                restoreFocus={restoreFocus}
                                onToggle={() => toggle(column)}
                            />
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

ColumnChooserPopup.displayName = 'ColumnChooserPopup';

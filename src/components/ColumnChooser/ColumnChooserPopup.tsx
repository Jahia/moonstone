import clsx from 'clsx';
import React, { useId, useRef, useState } from 'react';

import { ColumnChooserRow } from './ColumnChooserRow';
import { Button } from '~/components/Button';
import { WithoutField } from '~/components/Field/Field.context';
import { SearchInput } from '~/components/Input';
import { Typography } from '~/components/Typography';
import { ArrowDown, ArrowUp, HandleDrag } from '~/icons';

import type { ColumnChooserColumn, ColumnChooserProps } from './ColumnChooser.types';

import styles from './ColumnChooser.module.scss';

type ColumnChooserPopupProps = Pick<ColumnChooserProps<string>, 'columns' | 'resetColumns' | 'groups' | 'i18n'> & {
    readonly visibleKeys: ReadonlyArray<string>;
    readonly onChange: (visibleKeys: string[]) => void;
};

// Without case or accents
const simplify = (text: string) => text.normalize('NFD').replaceAll(/\p{Diacritic}/gu, '').toLowerCase();

export const ColumnChooserPopup = ({
    columns, visibleKeys, resetColumns, groups, i18n, onChange,
}: ColumnChooserPopupProps) => {
    const baseId = useId();
    const focusIds = useRef<string[]>([]);
    const searchRef = useRef<HTMLInputElement>(null);
    const [search, setSearch] = useState('');
    const [announcement, setAnnouncement] = useState('');
    const [draggedKey, setDraggedKey] = useState<string | null>(null);
    // The visible column that the dragged one lands before. The number of visible columns stands for the end of the list
    const [dropIndex, setDropIndex] = useState<number | null>(null);

    const lockedColumns = columns.filter(column => column.isLocked);
    // The locked columns come first, even when the keys leave them out. A saved choice can name a column that no longer exists
    const getColumns = (keys: ReadonlyArray<string>) => [...new Set([...lockedColumns.map(column => column.key), ...keys])]
        .map(key => columns.find(column => column.key === key))
        .filter(Boolean);
    const visibleColumns = getColumns(visibleKeys);
    const defaultColumns = resetColumns && getColumns(resetColumns);

    const query = simplify(search.trim());

    const changeSearch = (text: string) => {
        setSearch(text);
        setAnnouncement('');
    };

    const getId = (column: ColumnChooserColumn<string>) => `${baseId}-column-${column.key}`;

    const change = (next: ColumnChooserColumn<string>[]) => onChange(next.map(column => column.key));

    const toggle = (toggled: ColumnChooserColumn<string>) => {
        setAnnouncement('');
        change(visibleColumns.includes(toggled)
            ? visibleColumns.filter(column => column !== toggled)
            : [...visibleColumns, toggled]);
    };

    const move = (moved: ColumnChooserColumn<string>, to: number) => {
        const next = visibleColumns.filter(column => column !== moved);
        next.splice(to, 0, moved);
        change(next);
        setAnnouncement((i18n?.columnMoved || '{{name}} moved to position {{position}}')
            .replaceAll('{{name}}', () => moved.label)
            .replaceAll('{{position}}', String(to + 1)));
    };

    const draggedIndex = visibleColumns.findIndex(column => column.key === draggedKey);

    const endDrag = () => {
        setDraggedKey(null);
        setDropIndex(null);
    };

    // A column that changes group gets a new checkbox, a moved row loses the focus, and an arrow can become disabled.
    // Not in the handler of the change: the screen can apply it later, such as after a save
    const restoreFocus = () => {
        if (document.activeElement === document.body || document.activeElement.matches(':disabled')) {
            focusIds.current.map(id => document.getElementById(id)).find(control => control?.matches(':enabled'))?.focus();
        }
    };

    const getMoveProps = (column: ColumnChooserColumn<string>) => {
        const index = visibleColumns.indexOf(column);
        // A search hides the neighbours of the column
        const isFixed = column.isLocked || query !== '';
        const getLabel = (text: string) => text.replaceAll('{{name}}', () => column.label);
        return {
            className: clsx({
                [styles.columnChooser_row_dragged]: index === draggedIndex,
                [styles.columnChooser_row_dropBefore]: dropIndex === index,
                [styles.columnChooser_row_dropAfter]: dropIndex === visibleColumns.length && index === dropIndex - 1,
            }),
            // The mouse drags the handle, the keyboard and the screen readers use the arrows
            handle: (
                <span
                    aria-hidden="true"
                    className={styles.columnChooser_handle_icon}
                    draggable={!isFixed}
                    onDragEnd={endDrag}
                    onDragStart={(e) => {
                        e.dataTransfer.effectAllowed = 'move';
                        // Firefox starts no drag without data, and a type of its own keeps it out of the text fields
                        e.dataTransfer.setData('moonstone_column', column.key);
                        e.dataTransfer.setDragImage(e.currentTarget.closest('li'), 0, 0);
                        setDraggedKey(column.key);
                    }}
                >
                    <HandleDrag color="gray"/>
                </span>
            ),
            arrows: (
                <>
                    <Button
                        isDisabled={isFixed || index === lockedColumns.length}
                        aria-label={getLabel(i18n?.moveUpButton || 'Move {{name}} up')}
                        icon={<ArrowUp/>}
                        id={`${getId(column)}-up`}
                        variant="ghost"
                        onClick={() => move(column, index - 1)}
                    />
                    <Button
                        isDisabled={isFixed || index === visibleColumns.length - 1}
                        aria-label={getLabel(i18n?.moveDownButton || 'Move {{name}} down')}
                        icon={<ArrowDown/>}
                        id={`${getId(column)}-down`}
                        variant="ghost"
                        onClick={() => move(column, index + 1)}
                    />
                </>
            ),
            onDragOver: (e: React.DragEvent) => {
                if (draggedIndex >= 0) {
                    e.preventDefault();
                    const { top, height } = e.currentTarget.getBoundingClientRect();
                    const target = e.clientY < top + (height / 2) ? index : index + 1;
                    // Before or after itself, the column stays where it is, and the locked columns stay first
                    const canDrop = target !== draggedIndex && target !== draggedIndex + 1 && target >= lockedColumns.length;
                    setDropIndex(canDrop ? target : null);
                }
            },
            onDrop: (e: React.DragEvent) => {
                e.preventDefault();
                if (draggedIndex >= 0 && dropIndex !== null) {
                    move(visibleColumns[draggedIndex], dropIndex > draggedIndex ? dropIndex - 1 : dropIndex);
                }
            },
        };
    };

    const hiddenColumns = columns.filter(column => !visibleColumns.includes(column));
    const sections = [
        {
            id: `${baseId}-visible`,
            label: i18n?.visibleGroupLabel || 'Visible columns',
            columns: visibleColumns,
        },
        ...groups.map((group, index) => ({
            // Not the key: a space in it would break aria-labelledby
            id: `${baseId}-group-${index}`,
            label: group.label,
            columns: hiddenColumns.filter(column => column.group === group.key),
        })),
        {
            id: `${baseId}-hidden`,
            label: i18n?.hiddenGroupLabel || 'Hidden columns',
            columns: hiddenColumns.filter(column => !groups.some(group => group.key === column.group)),
        },
    ].map(section => ({
        ...section,
        columns: section.columns.filter(column => simplify(column.label).includes(query)),
    })).filter(section => section.columns.length > 0);
    const isEmpty = query !== '' && sections.length === 0;

    return (
        <>
            {/* The search is not the control of a Field around the button */}
            <WithoutField>
                <SearchInput
                    aria-label={i18n?.searchLabel || 'Search columns'}
                    ref={searchRef}
                    value={search}
                    onChange={e => changeSearch(e.target.value)}
                    onClear={() => changeSearch('')}
                />
            </WithoutField>
            <div
                className={styles.columnChooser_groups}
                onFocus={(e) => {
                    // The focused control, then the ones that can replace it: the arrows of its row, and its checkbox
                    const controls = e.target.closest('li')?.querySelectorAll('button, input');
                    focusIds.current = [e.target, ...Array.from(controls ?? []).reverse()].map(control => control.id);
                }}
            >
                {sections.map(section => (
                    <div key={section.id}>
                        <Typography component="h5" id={section.id} variant="caption" weight="bold">{section.label}</Typography>
                        {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- only the end of a mouse drag, the arrows are its keyboard alternative */}
                        <ul
                            aria-labelledby={section.id}
                            className={styles.columnChooser_list}
                            onDragLeave={(e) => {
                                if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                                    setDropIndex(null);
                                }
                            }}
                        >
                            {section.columns.map(column => (
                                <ColumnChooserRow
                                    isVisible={visibleColumns.includes(column)}
                                    column={column}
                                    id={getId(column)}
                                    key={column.key}
                                    restoreFocus={restoreFocus}
                                    onToggle={() => toggle(column)}
                                    {...(visibleColumns.includes(column) && getMoveProps(column))}
                                />
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            {/* It stays mounted, so that a screen reader reads its new text */}
            <div className={clsx(!isEmpty && styles.columnChooser_announcement)} role="status">
                {isEmpty ? <Typography className={styles.columnChooser_empty} variant="caption">{i18n?.searchEmptyText || 'No column matches the search'}</Typography> : announcement}
            </div>
            {defaultColumns && (
                <Button
                    isDisabled={defaultColumns.length === visibleColumns.length && defaultColumns.every((column, index) => column === visibleColumns[index])}
                    className={styles.columnChooser_reset}
                    label={i18n?.resetButton || 'Reset'}
                    variant="outlined"
                    onClick={() => {
                        setAnnouncement('');
                        change(defaultColumns);
                        // The button becomes disabled, and would lose the focus
                        searchRef.current.focus();
                    }}
                />
            )}
        </>
    );
};

ColumnChooserPopup.displayName = 'ColumnChooserPopup';

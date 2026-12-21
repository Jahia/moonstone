import clsx from 'clsx';
import React, { useId, useLayoutEffect, useRef, useState } from 'react';

import { Button } from '~/components/Button';
import { CheckboxItem } from '~/components/CheckboxGroup';
import { WithoutField } from '~/components/Field/Field.context';
import { SearchInput } from '~/components/Input';
import { Popover } from '~/components/Popover';
import { Tooltip } from '~/components/Tooltip';
import { Typography } from '~/components/Typography';
import { mergeHandlers, shouldIgnoreKey } from '~/hooks';
import { ArrowDown, ArrowUp, HandleDrag, ViewColumn } from '~/icons';

import type { ColumnChooserColumn, ColumnChooserProps } from './ColumnChooser.types';
import type { PopoverCloseReason } from '~/components/Popover';

import styles from './ColumnChooser.module.scss';

type Drop = {
    key: string;
    isBefore: boolean;
};

export const ColumnChooser: React.FC<ColumnChooserProps> = ({
    columns,
    value,
    onChange,
    groups,
    actions,
    isDisabled = false,
    i18n,
    className,
    ...props
}) => {
    const buttonLabel = i18n?.buttonLabel || 'Choose the columns';
    const [button, setButton] = useState<HTMLButtonElement | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const [moved, setMoved] = useState('');
    const [dragged, setDragged] = useState<string | null>(null);
    const [drop, setDrop] = useState<Drop | null>(null);
    const baseId = useId();
    // Ids come from the index of the column, so that no key can collide with another id
    const checkboxId = (column: ColumnChooserColumn) => `${baseId}-column${columns.indexOf(column)}`;

    // A toggled or moved column is a new element, or a disabled one, so the focus is lost:
    // the next render gives it to the first of these ids that can take it
    const focusIds = useRef<string[]>([]);
    useLayoutEffect(() => {
        const ids = focusIds.current;
        focusIds.current = [];
        const active = document.activeElement;
        if (ids.length > 0 && (active === document.body || active?.hasAttribute('disabled'))) {
            ids.map(id => document.getElementById(id)).find(element => element && !element.hasAttribute('disabled'))?.focus();
        }
    });

    // A column added to the visible keys goes after the closest column before it in `columns` that is visible
    const insertAtItsPlace = (keys: string[], added: ColumnChooserColumn) => {
        const before = columns.slice(0, columns.indexOf(added)).reverse().find(column => keys.includes(column.key));
        const next = [...keys];
        next.splice(before ? next.indexOf(before.key) + 1 : 0, 0, added.key);
        return next;
    };

    // The visible keys in display order, the order of `value`, which keeps the keys that are not in `columns`.
    // A locked column is always visible, whatever the value says
    const visibleKeys = columns
        .filter(column => column.isLocked && !value.includes(column.key))
        .reduce(insertAtItsPlace, [...new Set(value)]);
    const visibleColumns = columns.filter(column => visibleKeys.includes(column.key)).sort((a, b) => visibleKeys.indexOf(a.key) - visibleKeys.indexOf(b.key));
    const isVisible = (column: ColumnChooserColumn) => visibleKeys.includes(column.key);
    const query = search.trim().toLowerCase();
    // The order only shows in the full list, so the columns move only when no search filters them
    const isReorderable = query === '';

    const toggle = (toggled: ColumnChooserColumn) => {
        focusIds.current = [checkboxId(toggled)];
        setMoved('');
        onChange(isVisible(toggled) ? visibleKeys.filter(key => key !== toggled.key) : insertAtItsPlace(visibleKeys, toggled));
    };

    // The keys that are not in `columns` keep their place among the visible keys
    const move = (column: ColumnChooserColumn, to: number) => {
        const order = visibleColumns.map(visible => visible.key).filter(key => key !== column.key);
        order.splice(to, 0, column.key);
        const known = new Set(order);
        let next = 0;
        onChange(visibleKeys.map(key => (known.has(key) ? order[next++] : key)));
        setMoved((i18n?.columnMoved || '{{name}} moved to position {{position}}')
            .replaceAll('{{name}}', column.label)
            .replaceAll('{{position}}', String(to + 1)));
    };

    const moveBy = (column: ColumnChooserColumn, step: -1 | 1) => {
        const id = checkboxId(column);
        focusIds.current = step < 0 ? [`${id}-up`, `${id}-down`] : [`${id}-down`, `${id}-up`];
        move(column, visibleColumns.indexOf(column) + step);
    };

    const endDrag = () => {
        setDragged(null);
        setDrop(null);
    };

    const dropOn = (target: ColumnChooserColumn, isBefore: boolean) => {
        const column = visibleColumns.find(visible => visible.key === dragged);
        if (column && column !== target) {
            const rest = visibleColumns.filter(visible => visible !== column);
            move(column, rest.indexOf(target) + (isBefore ? 0 : 1));
        }

        endDrag();
    };

    // A click outside or a Tab out leaves the focus where the user put it
    const close = (reason?: PopoverCloseReason) => {
        setIsOpen(false);
        setSearch('');
        setMoved('');
        if (reason !== 'outside') {
            button?.focus();
        }
    };

    const renderVisibleRow = (column: ColumnChooserColumn, index: number) => {
        const id = checkboxId(column);
        const moveLabel = (label: string) => label.replaceAll('{{name}}', column.label);
        return (
            // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the drop target of a mouse drag; the move buttons are its keyboard alternative
            <li
                className={clsx(styles.columnChooser_row, {
                    [styles.columnChooser_row_dragged]: dragged === column.key,
                    [styles.columnChooser_row_dropBefore]: drop?.key === column.key && drop.isBefore,
                    [styles.columnChooser_row_dropAfter]: drop?.key === column.key && !drop.isBefore,
                })}
                key={column.key}
                onDragOver={(e) => {
                    if (dragged) {
                        e.preventDefault();
                        const rect = e.currentTarget.getBoundingClientRect();
                        const isBefore = e.clientY < rect.top + (rect.height / 2);
                        // dragover fires many times a second: render only when the drop place changes
                        if (drop?.key !== column.key || drop.isBefore !== isBefore) {
                            setDrop({
                                key: column.key,
                                isBefore,
                            });
                        }
                    }
                }}
                onDrop={(e) => {
                    e.preventDefault();
                    dropOn(column, drop?.key === column.key && drop.isBefore);
                }}
            >
                {isReorderable && (
                    // The mouse drags the handle; the keyboard and the screen readers use the move buttons
                    <span
                        draggable
                        aria-hidden="true"
                        className={styles.columnChooser_handle}
                        onDragEnd={endDrag}
                        onDragStart={(e) => {
                            e.dataTransfer.effectAllowed = 'move';
                            e.dataTransfer.setData('text/plain', column.key);
                            const row = e.currentTarget.parentElement;
                            if (row && e.dataTransfer.setDragImage) {
                                e.dataTransfer.setDragImage(row, 16, 16);
                            }

                            setDragged(column.key);
                        }}
                    >
                        <HandleDrag color="gray"/>
                    </span>
                )}
                <div className={styles.columnChooser_checkbox}>
                    <CheckboxItem
                        isDisabled={column.isLocked}
                        checked
                        id={id}
                        label={column.label}
                        value={column.key}
                        onChange={() => toggle(column)}
                    />
                </div>
                {isReorderable && (
                    <>
                        <Button
                            isDisabled={index === 0}
                            aria-label={moveLabel(i18n?.moveUp || 'Move {{name}} up')}
                            icon={<ArrowUp/>}
                            id={`${id}-up`}
                            size="small"
                            variant="ghost"
                            onClick={() => moveBy(column, -1)}
                        />
                        <Button
                            isDisabled={index === visibleColumns.length - 1}
                            aria-label={moveLabel(i18n?.moveDown || 'Move {{name}} down')}
                            icon={<ArrowDown/>}
                            id={`${id}-down`}
                            size="small"
                            variant="ghost"
                            onClick={() => moveBy(column, 1)}
                        />
                    </>
                )}
            </li>
        );
    };

    const renderHiddenRow = (column: ColumnChooserColumn) => (
        <li className={clsx(styles.columnChooser_row, isReorderable && styles.columnChooser_row_indented)} key={column.key}>
            <CheckboxItem
                checked={false}
                id={checkboxId(column)}
                label={column.label}
                value={column.key}
                onChange={() => toggle(column)}
            />
        </li>
    );

    const renderSection = (key: string, title: string, sectionColumns: ColumnChooserColumn[], isVisibleSection: boolean) => {
        const shown = sectionColumns.filter(column => column.label.toLowerCase().includes(query));
        if (shown.length === 0) {
            return null;
        }

        const titleId = `${baseId}-${key}`;
        return (
            <div aria-labelledby={titleId} className={styles.columnChooser_section} key={key} role="group">
                <Typography id={titleId} variant="caption" weight="bold">{title}</Typography>
                {/* Not a CheckboxGroup: an item of a CheckboxGroup takes the isDisabled of the group, so a locked column could not be disabled alone */}
                <ul className={styles.columnChooser_list}>
                    {isVisibleSection ? shown.map(renderVisibleRow) : shown.map(renderHiddenRow)}
                </ul>
            </div>
        );
    };

    // Each group lists its hidden columns; a hidden column with no known group goes to the hidden columns, after the groups
    const hiddenColumns = columns.filter(column => !isVisible(column));
    const groupKeys = new Set(groups?.map(group => group.key));
    const sections = [
        renderSection('visible', i18n?.visibleColumns || 'Visible columns', visibleColumns, true),
        ...(groups ?? []).map((group, index) => renderSection(`group${index}`, group.label, hiddenColumns.filter(column => column.group === group.key), false)),
        renderSection('hidden', i18n?.hiddenColumns || 'Hidden columns', hiddenColumns.filter(column => !column.group || !groupKeys.has(column.group)), false),
    ].filter(Boolean);

    return (
        <>
            <Tooltip label={buttonLabel}>
                <Button
                    aria-haspopup="dialog"
                    aria-label={buttonLabel}
                    {...props}
                    {...mergeHandlers(props, {
                        onClick: () => (isOpen ? close() : setIsOpen(true)),
                        onKeyDown: (e: React.KeyboardEvent) => {
                            if (e.key === 'Escape' && isOpen && !shouldIgnoreKey(e)) {
                                e.stopPropagation();
                                close('escape');
                            }
                        },
                    })}
                    isDisabled={isDisabled}
                    aria-expanded={isOpen}
                    className={className}
                    data-moonstone="ColumnChooser"
                    icon={<ViewColumn/>}
                    ref={setButton}
                    variant="ghost"
                />
            </Tooltip>
            {isOpen && button && (
                <Popover anchor={button} className={styles.columnChooser_popover} title={buttonLabel} onClose={close}>
                    {/* The controls of the popup are not the control of a Field around the button */}
                    <WithoutField>
                        <SearchInput
                            aria-label={i18n?.searchLabel || 'Search columns'}
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setMoved('');
                            }}
                            onClear={() => setSearch('')}
                        />
                        {sections}
                    </WithoutField>
                    {/* The status stays mounted, so that a screen reader announces its new text */}
                    <div role="status">
                        {sections.length === 0 && <Typography variant="body">{i18n?.noMatch || 'No column matches the search'}</Typography>}
                        {moved && <span className={styles.columnChooser_announcement}>{moved}</span>}
                    </div>
                    {/* The popup stays open after an action, so that the user sees the columns change */}
                    {actions && actions.length > 0 && (
                        <div className={styles.columnChooser_actions}>
                            {actions.map(action => (
                                <Button
                                    isDisabled={action.isDisabled}
                                    icon={action.icon}
                                    key={action.key}
                                    label={action.label}
                                    variant="outlined"
                                    onClick={action.onClick}
                                />
                            ))}
                        </div>
                    )}
                </Popover>
            )}
        </>
    );
};

ColumnChooser.displayName = 'ColumnChooser';

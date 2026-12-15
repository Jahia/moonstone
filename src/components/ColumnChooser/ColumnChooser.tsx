import React, { useId, useLayoutEffect, useRef, useState } from 'react';

import { Button } from '~/components/Button';
import { CheckboxItem } from '~/components/CheckboxGroup';
import { WithoutField } from '~/components/Field/Field.context';
import { SearchInput } from '~/components/Input';
import { Popover } from '~/components/Popover';
import { Tooltip } from '~/components/Tooltip';
import { Typography } from '~/components/Typography';
import { mergeHandlers, shouldIgnoreKey } from '~/hooks';
import { ViewColumn } from '~/icons';

import type { ColumnChooserColumn, ColumnChooserProps } from './ColumnChooser.types';
import type { PopoverCloseReason } from '~/components/Popover';

import styles from './ColumnChooser.module.scss';

export const ColumnChooser: React.FC<ColumnChooserProps> = ({
    columns,
    value,
    onChange,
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
    const baseId = useId();
    // Ids come from the index of the column, so that no key can collide with another id
    const checkboxId = (column: ColumnChooserColumn) => `${baseId}-column${columns.indexOf(column)}`;

    // A toggled column moves to the other section, so its checkbox is a new element, and the focus is lost:
    // the next render gives it to the new checkbox
    const toggledId = useRef<string | null>(null);
    useLayoutEffect(() => {
        const id = toggledId.current;
        toggledId.current = null;
        if (id && document.activeElement === document.body) {
            document.getElementById(id)?.focus();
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

    const toggle = (toggled: ColumnChooserColumn) => {
        toggledId.current = checkboxId(toggled);
        onChange(isVisible(toggled) ? visibleKeys.filter(key => key !== toggled.key) : insertAtItsPlace(visibleKeys, toggled));
    };

    // A click outside or a Tab out leaves the focus where the user put it
    const close = (reason?: PopoverCloseReason) => {
        setIsOpen(false);
        setSearch('');
        if (reason !== 'outside') {
            button?.focus();
        }
    };

    const renderSection = (title: string, isVisibleSection: boolean) => {
        const sectionColumns = (isVisibleSection ? visibleColumns : columns.filter(column => !isVisible(column)))
            .filter(column => column.label.toLowerCase().includes(query));
        if (sectionColumns.length === 0) {
            return null;
        }

        const titleId = `${baseId}-${isVisibleSection ? 'visible' : 'hidden'}`;
        return (
            <div aria-labelledby={titleId} className={styles.columnChooser_section} role="group">
                <Typography id={titleId} variant="caption" weight="bold">{title}</Typography>
                {/* Not a CheckboxGroup: an item of a CheckboxGroup takes the isDisabled of the group, so a locked column could not be disabled alone */}
                <ul className={styles.columnChooser_list}>
                    {sectionColumns.map(column => (
                        <li className={styles.columnChooser_row} key={column.key}>
                            <CheckboxItem
                                isDisabled={column.isLocked}
                                checked={isVisibleSection}
                                id={checkboxId(column)}
                                label={column.label}
                                value={column.key}
                                onChange={() => toggle(column)}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        );
    };

    const visibleSection = renderSection(i18n?.visibleColumns || 'Visible columns', true);
    const hiddenSection = renderSection(i18n?.hiddenColumns || 'Hidden columns', false);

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
                            onChange={e => setSearch(e.target.value)}
                            onClear={() => setSearch('')}
                        />
                        {visibleSection}
                        {hiddenSection}
                    </WithoutField>
                    {/* The status stays mounted, so that a screen reader announces its new text */}
                    <div role="status">
                        {!visibleSection && !hiddenSection && <Typography variant="body">{i18n?.noMatch || 'No column matches the search'}</Typography>}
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
                                    variant="ghost"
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

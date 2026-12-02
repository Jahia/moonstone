import React, { useId, useLayoutEffect, useRef, useState } from 'react';

import { Button } from '~/components/Button';
import { CheckboxItem } from '~/components/CheckboxGroup';
import { SearchInput } from '~/components/Input';
import { Popover } from '~/components/Popover/Popover';
import { Tooltip } from '~/components/Tooltip';
import { Typography } from '~/components/Typography';
import { shouldIgnoreKey } from '~/hooks';
import { ViewColumn } from '~/icons';

import type { ColumnChooserColumn, ColumnChooserProps } from './ColumnChooser.types';
import type { PopoverCloseReason } from '~/components/Popover/Popover';

import styles from './ColumnChooser.module.scss';

export const ColumnChooser: React.FC<ColumnChooserProps> = ({
    columns,
    value,
    onChange,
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

    // A locked column is always visible, whatever the value says
    const isVisible = (column: ColumnChooserColumn) => Boolean(column.isLocked) || value.includes(column.key);
    const query = search.trim().toLowerCase();

    const toggle = (toggled: ColumnChooserColumn) => {
        toggledId.current = checkboxId(toggled);
        const isVisibleAfter = (column: ColumnChooserColumn) => (column === toggled ? !isVisible(column) : isVisible(column));
        onChange(columns.filter(isVisibleAfter).map(column => column.key));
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
        const sectionColumns = columns.filter(column => isVisible(column) === isVisibleSection && column.label.toLowerCase().includes(query));
        if (sectionColumns.length === 0) {
            return null;
        }

        const titleId = `${baseId}-${isVisibleSection ? 'visible' : 'hidden'}`;
        return (
            <div aria-labelledby={titleId} className={styles.columnChooser_section} role="group">
                <Typography id={titleId} variant="caption" weight="bold">{title}</Typography>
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
                    {...props}
                    isDisabled={isDisabled}
                    aria-expanded={isOpen}
                    aria-haspopup="dialog"
                    aria-label={buttonLabel}
                    className={className}
                    data-moonstone="ColumnChooser"
                    icon={<ViewColumn/>}
                    ref={setButton}
                    variant="ghost"
                    onClick={() => (isOpen ? close() : setIsOpen(true))}
                    onKeyDown={(e) => {
                        if (e.key === 'Escape' && isOpen && !shouldIgnoreKey(e)) {
                            e.stopPropagation();
                            close('escape');
                        }
                    }}
                />
            </Tooltip>
            {isOpen && button && (
                <Popover anchor={button} className={styles.columnChooser_popover} title={buttonLabel} onClose={close}>
                    <SearchInput
                        aria-label={i18n?.searchLabel || 'Search columns'}
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        onClear={() => setSearch('')}
                    />
                    {visibleSection}
                    {hiddenSection}
                    {/* The status stays mounted, so that a screen reader announces its new text */}
                    <div role="status">
                        {!visibleSection && !hiddenSection && <Typography variant="body">{i18n?.noMatch || 'No column matches the search'}</Typography>}
                    </div>
                </Popover>
            )}
        </>
    );
};

ColumnChooser.displayName = 'ColumnChooser';

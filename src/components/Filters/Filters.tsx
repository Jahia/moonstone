import clsx from 'clsx';
import React, { useLayoutEffect, useRef, useState } from 'react';

import { FilterChip } from './FilterChip';
import { Button } from '~/components/Button';
import { Menu, MenuItem } from '~/components/Menu';
import { Filter } from '~/icons';

import type { FiltersCloseReason, FiltersItem, FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

// Stands for the Add filter menu where a filter key is expected: no key equals a symbol
const ADD_FILTER = Symbol('addFilter');

const menuAnchorPosition = {
    top: 4,
    left: 0,
};

// The max height of the menu of a default Dropdown
const MENU_MAX_HEIGHT = '270px';

// The chip to focus after a render, and the element that had the focus when a handler asked for it
type FocusRequest = {
    key: string | typeof ADD_FILTER;
    from: Element | null;
};

const hasValue = (filter: FiltersItem) => filter.hasValue ?? Boolean(filter.valueLabel);

export const Filters: React.FC<FiltersProps> = ({
    filters,
    onClearAll,
    isDisabled = false,
    i18n,
    className,
    ...props
}) => {
    // The one open popup: the key of a filter, or the Add filter menu
    const [open, setOpen] = useState<string | typeof ADD_FILTER | null>(null);
    const rootRef = useRef<HTMLDivElement>(null);
    const chipButtons = useRef(new Map<string, HTMLButtonElement>());
    const addFilterRef = useRef<HTMLButtonElement>(null);
    const addFilterLabel = i18n?.addFilter || 'Add filter';
    const clearFilterLabel = i18n?.clearFilter || 'Clear the {{name}} filter';
    // Clear all leaves with the values, so a status says it cleared them; a clear of one chip hides it again
    const [isCleared, setIsCleared] = useState(false);

    // An added chip shows while its popup is open or while it has a value
    const shownFilters = filters.filter(filter => !filter.isAddable || hasValue(filter) || filter.key === open);
    const filtersToAdd = filters.filter(filter => filter.isAddable && !shownFilters.includes(filter));

    // A close or a clear can remove the control that has the focus: a popup, a clear button, a chip, Clear all.
    // The next render then gives the focus to the chip of this key, or else to Add filter, or else to the first control
    const focusAfter = useRef<FocusRequest | null>(null);
    const focusAfterRender = (key: FocusRequest['key']) => {
        focusAfter.current = {
            key,
            from: document.activeElement,
        };
    };

    useLayoutEffect(() => {
        const request = focusAfter.current;
        const active = document.activeElement;
        const isFromHere = Boolean(request && rootRef.current?.contains(request.from));
        // The control still has the focus: the product may remove it after another render
        if (!request || (isFromHere && request.from === active)) {
            return;
        }

        focusAfter.current = null;
        // The focus is on the page with the control still there: the user left it
        if (active !== document.body || isFromHere) {
            return;
        }

        const { key } = request;

        const chip = typeof key === 'string' ? chipButtons.current.get(key) : null;
        const addFilter = addFilterRef.current?.disabled ? null : addFilterRef.current;
        (chip ?? addFilter ?? rootRef.current?.querySelector<HTMLElement>('button:not(:disabled)'))?.focus();
    });

    // The open popup as the handlers see it, before the next render: two handlers of one click see the same popup
    const openRef = useRef(open);
    const changeOpen = (next: string | typeof ADD_FILTER | null, reason: FiltersCloseReason = 'outside') => {
        const previous = openRef.current;
        if (previous === next) {
            return;
        }

        openRef.current = next;
        setOpen(next);
        if (typeof previous === 'string') {
            filters.find(filter => filter.key === previous)?.onClose?.(reason);
        }
    };

    // A click outside or a Tab out leaves the focus where the user put it; every other close gives it back to the chip.
    // Only the popup that is still open closes: the click that opens another popup has already closed this one
    const close = (key: string | typeof ADD_FILTER, reason: FiltersCloseReason) => {
        if (openRef.current !== key) {
            return;
        }

        if (reason !== 'outside') {
            focusAfterRender(key);
        }

        changeOpen(null, reason);
    };

    // A filter with no popup: its chip can leave when it turns off, and it appears when the Add filter menu turns it on
    const toggle = (filter: FiltersItem, event: React.MouseEvent) => {
        setIsCleared(false);
        focusAfterRender(filter.key);
        changeOpen(null);
        filter.onToggle?.(event);
    };

    return (
        <div
            className={clsx(styles.filters, className)}
            ref={rootRef}
            {...props}
            data-moonstone="Filters"
        >
            {shownFilters.map(filter => (
                <FilterChip
                    hasValue={hasValue(filter)}
                    isDisabled={isDisabled || Boolean(filter.isDisabled)}
                    isOpen={open === filter.key}
                    buttonRef={(button) => {
                        if (button) {
                            chipButtons.current.set(filter.key, button);
                        } else {
                            chipButtons.current.delete(filter.key);
                        }
                    }}
                    clearLabel={clearFilterLabel.replaceAll('{{name}}', filter.label)}
                    filter={filter}
                    key={filter.key}
                    onClear={(event) => {
                        setIsCleared(false);
                        focusAfterRender(filter.key);
                        filter.onClear?.(event);
                    }}
                    onClose={reason => close(filter.key, reason)}
                    onToggle={(event) => {
                        if (filter.onToggle) {
                            toggle(filter, event);
                        } else if (openRef.current === filter.key) {
                            close(filter.key, 'chip');
                        } else {
                            changeOpen(filter.key);
                        }
                    }}
                />
            ))}
            {filters.some(filter => filter.isAddable) && (
                <Button
                    isDisabled={isDisabled || filtersToAdd.length === 0}
                    aria-expanded={open === ADD_FILTER}
                    aria-haspopup="menu"
                    icon={<Filter/>}
                    label={addFilterLabel}
                    ref={addFilterRef}
                    variant="outlined"
                    onClick={() => changeOpen(openRef.current === ADD_FILTER ? null : ADD_FILTER)}
                />
            )}
            {open === ADD_FILTER && (
                <Menu
                    isDisplayed
                    anchorEl={addFilterRef}
                    anchorPosition={menuAnchorPosition}
                    aria-label={addFilterLabel}
                    maxHeight={MENU_MAX_HEIGHT}
                    // Menu gives the focus back to the element that had it when it opened: a browser that does not focus a
                    // clicked button leaves it on the page, so Escape also asks for the focus on Add filter
                    onClose={event => close(ADD_FILTER, event.type === 'keydown' ? 'escape' : 'outside')}
                >
                    {filtersToAdd.map(filter => (
                        <MenuItem
                            isDisabled={filter.isDisabled}
                            iconStart={filter.iconStart}
                            key={filter.key}
                            label={filter.label}
                            onClick={event => (filter.onToggle ? toggle(filter, event) : changeOpen(filter.key))}
                        />
                    ))}
                </Menu>
            )}
            {onClearAll && filters.some(hasValue) && (
                <Button
                    isDisabled={isDisabled}
                    label={i18n?.clearAll || 'Clear all'}
                    variant="outlined"
                    onClick={(event) => {
                        // The button leaves with the values, so the focus goes to Add filter, or else to the first chip
                        focusAfterRender(ADD_FILTER);
                        setIsCleared(true);
                        onClearAll(event);
                    }}
                />
            )}
            {/* The status stays mounted, so that a screen reader announces its new text */}
            <div className={styles.filters_status} role="status">
                {isCleared && !filters.some(hasValue) && (i18n?.filtersCleared || 'Filters cleared')}
            </div>
        </div>
    );
};

Filters.displayName = 'Filters';

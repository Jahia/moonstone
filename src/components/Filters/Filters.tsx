import { Composite, CompositeItem } from '@floating-ui/react';
import clsx from 'clsx';
import React, { useRef, useState } from 'react';

import { AddFilterMenu } from './AddFilterMenu';
import { FilterChip } from './FilterChip';
import { FilterPopup } from './FilterPopup';
import { Button } from '~/components/Button';
import { getInitialIndex, mergeHandlers, rovingItemProps, useRovingTabIndex } from '~/hooks';
import { Filter } from '~/icons';
import { warnOnce } from '~/utils/warnOnce';

import type { FiltersItem, FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

// Inside the component, the type of each value is not known
type AnyValues = Record<string, unknown>;
type AnyFilter = FiltersItem<AnyValues, string>;

type OpenPopup = {
    key: string;
    anchorEl: HTMLElement;
};

// Some fields, such as DateTimeInput, give null once emptied
const isDefined = (filter: AnyFilter, value: unknown) => value != null && filter.getValueLabels(value).length > 0;

export const Filters = <Values extends object, GroupKey extends string = never>({
    filters,
    groups = [],
    values,
    defaultValues,
    onValuesChange,
    isDisabled = false,
    i18n,
    className,
    ...props
}: FiltersProps<Values, GroupKey>) => {
    const rovingTabIndex = useRovingTabIndex();
    const [uncontrolledValues, setUncontrolledValues] = useState(defaultValues ?? {});
    const [open, setOpen] = useState<OpenPopup | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCleared, setIsCleared] = useState(false);
    const addFilterRef = useRef<HTMLButtonElement>(null);
    const chips = useRef<Record<string, HTMLButtonElement | null>>({});

    const applied = (values ?? uncontrolledValues) as AnyValues;
    const knownFilters = (filters as unknown as AnyFilter[]).filter((filter, index, all) => {
        const isFirst = all.findIndex(({ key }) => key === filter.key) === index;
        if (!isFirst) {
            warnOnce(`Filters.key.${filter.key}`, `Filters: several filters have the key "${filter.key}", only the first one is shown`);
        }

        return isFirst;
    });
    const items = knownFilters.map(filter => ({
        filter,
        hasValue: isDefined(filter, applied[filter.key]),
        isDisabled: isDisabled || Boolean(filter.isDisabled),
    }));
    const defaultItems = items.filter(({ filter }) => filter.isDisplayedByDefault);
    const otherItems = items.filter(({ filter }) => !filter.isDisplayedByDefault);
    // The filter that is being added: its chip comes last, and leaves if the popup closes with no value
    const addingItem = otherItems.find(({ filter, hasValue }) => filter.key === open?.key && !hasValue);
    const chipItems = [...defaultItems, ...otherItems.filter(({ hasValue }) => hasValue), ...(addingItem ? [addingItem] : [])];
    const filtersToAdd = otherItems.filter(item => !chipItems.includes(item)).map(({ filter }) => filter);
    const isAddFilterDisabled = isDisabled || filtersToAdd.length === 0;
    const addFilterLabel = i18n?.addFilterButton || 'Add filter';
    // A disabled filter keeps its value
    const hasClearAll = chipItems.some(({ filter, hasValue }) => hasValue && !filter.isDisabled);
    const openFilter = chipItems.find(item => item.filter.key === open?.key && !item.isDisabled)?.filter;
    // Disabled while its popup was open: the popup must not come back later
    if (open && !openFilter) {
        setOpen(null);
    }

    // The controls of the row, in DOM order: the chip of each filter and its clear button, Add filter, then Clear all.
    // The Tab stop stays on the control that anchors the open popup
    const controls = chipItems.flatMap(item => [
        {
            key: `chip:${item.filter.key}`,
            isSelected: item.filter === openFilter && item !== addingItem,
            isDisabled: item.isDisabled,
        },
        ...(item.hasValue
            ? [{
                    key: `clear:${item.filter.key}`,
                    isDisabled: item.isDisabled,
                }]
            : []),
    ]);
    if (otherItems.length > 0) {
        controls.push({
            key: 'add',
            isSelected: Boolean(addingItem),
            isDisabled: isAddFilterDisabled,
        });
    }

    if (hasClearAll) {
        controls.push({
            key: 'clearAll',
            isDisabled,
        });
    }

    const report = (getValue: (filter: AnyFilter) => unknown) => {
        const nextValues = Object.fromEntries(knownFilters
            .map(filter => [filter, getValue(filter)] as const)
            .filter(([filter, value]) => isDefined(filter, value))
            .map(([filter, value]) => [filter.key, value])) as Partial<Values>;
        setIsCleared(false);
        setUncontrolledValues(nextValues);
        onValuesChange?.(nextValues);
    };

    // The chip of an added filter leaves with its value. Runs once the row is rendered and the Popover has given the focus back
    const focusChip = (filter: AnyFilter, value: unknown) => {
        const isChipShown = filter.isDisplayedByDefault || isDefined(filter, value);
        setTimeout(() => ((isChipShown && chips.current[filter.key]) || addFilterRef.current)?.focus());
    };

    const apply = (filter: AnyFilter, value: unknown) => {
        const appliedValue = applied[filter.key];
        if (isDefined(filter, value) ? value !== appliedValue : isDefined(filter, appliedValue)) {
            report(other => (other === filter ? value : applied[other.key]));
        }

        setOpen(null);
        focusChip(filter, value);
    };

    const clearAll = () => {
        report(filter => (filter.isDisabled ? applied[filter.key] : undefined));
        setIsCleared(true);
        // The button leaves with the values. The chips shown by default come first
        focusChip(chipItems.find(item => !item.isDisabled).filter, undefined);
    };

    return (
        <>
            <Composite
                {...rovingTabIndex.getCompositeProps(getInitialIndex(controls), controls.map(({ key }) => key))}
                render={compositeProps => (
                    <div
                        aria-label={i18n?.toolbarLabel || 'Filters'}
                        role="toolbar"
                        {...compositeProps}
                        {...mergeHandlers(props, {
                            onKeyDown: rovingTabIndex.onKeyDown(compositeProps.onKeyDown),
                            onBlur: rovingTabIndex.onBlur,
                        })}
                        className={clsx(styles.filters, className)}
                        data-moonstone="Filters"
                    />
                )}
            >
                {chipItems.map(({ filter, hasValue, isDisabled: isChipDisabled }) => (
                    <FilterChip
                        isDisabled={isChipDisabled}
                        isOpen={filter === openFilter}
                        chipRef={(chip) => {
                            chips.current[filter.key] = chip;
                        }}
                        i18n={i18n}
                        key={filter.key}
                        label={filter.label}
                        valueLabels={hasValue ? filter.getValueLabels(applied[filter.key]) : []}
                        onClear={() => apply(filter, undefined)}
                        onClick={(e) => {
                            setOpen(filter === openFilter
                                ? null
                                : {
                                        key: filter.key,
                                        anchorEl: e.currentTarget as HTMLElement,
                                    });
                        }}
                    />
                ))}
                {otherItems.length > 0 && (
                    <CompositeItem
                        {...rovingItemProps}
                        ref={addFilterRef}
                        render={(
                            <Button
                                isDisabled={isAddFilterDisabled}
                                aria-expanded={isMenuOpen}
                                icon={<Filter/>}
                                label={addFilterLabel}
                                variant="outlined"
                                onClick={() => {
                                    // It anchors the popup of a filter that is being added, and then only closes it
                                    setIsMenuOpen(open?.anchorEl !== addFilterRef.current);
                                    setOpen(null);
                                }}
                            />
                        )}
                    />
                )}
                {hasClearAll && (
                    <CompositeItem
                        {...rovingItemProps}
                        render={<Button isDisabled={isDisabled} label={i18n?.clearAllButton || 'Clear all'} variant="ghost" onClick={clearAll}/>}
                    />
                )}
                {/* Always mounted, so that screen readers read its new text */}
                <div className={styles.filters_status} role="status">
                    {isCleared && !hasClearAll && (i18n?.filtersCleared || 'Filters cleared')}
                </div>
            </Composite>
            {/* Outside the toolbar, whose keys would act on the controls of the menu and of the popup */}
            {isMenuOpen && (
                <AddFilterMenu
                    anchorEl={addFilterRef}
                    filters={filtersToAdd}
                    groups={groups}
                    label={addFilterLabel}
                    onAdd={(key) => {
                        setIsMenuOpen(false);
                        // The chip leaves when the popup closes with no value: Add filter then gets the focus back
                        setOpen({
                            key,
                            anchorEl: addFilterRef.current,
                        });
                    }}
                    onClose={() => {
                        setIsMenuOpen(false);
                        addFilterRef.current.focus();
                    }}
                />
            )}
            {openFilter && (
                <FilterPopup
                    isValid={value => !isDefined(openFilter, value) || openFilter.isValid?.(value) !== false}
                    anchorEl={open.anchorEl}
                    appliedValue={applied[openFilter.key]}
                    i18n={i18n}
                    key={openFilter.key}
                    label={openFilter.label}
                    selector={openFilter.selector}
                    onApply={value => apply(openFilter, value)}
                    onClose={() => {
                        setOpen(null);
                        // Closed by a press on the chip of the filter that is being added
                        if (document.activeElement === chips.current[openFilter.key]) {
                            focusChip(openFilter, applied[openFilter.key]);
                        }
                    }}
                />
            )}
        </>
    );
};

Filters.displayName = 'Filters';

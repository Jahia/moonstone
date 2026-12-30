import { Composite, CompositeItem } from '@floating-ui/react';
import clsx from 'clsx';
import React, { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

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
    // The default chips, then the others in the order of their values, then the one that is being added
    const otherKeys = [...new Set([...Object.keys(applied), open?.key])];
    const chipItems = [
        ...knownFilters.filter(filter => filter.isDisplayedByDefault),
        ...otherKeys.map(key => knownFilters.find(filter => filter.key === key && !filter.isDisplayedByDefault)).filter(Boolean),
    ]
        .map(filter => ({
            filter,
            hasValue: isDefined(filter, applied[filter.key]),
            isDisabled: isDisabled || Boolean(filter.isDisabled),
        }))
        .filter(({ filter, hasValue }) => filter.isDisplayedByDefault || hasValue || filter.key === open?.key);
    const hasAddFilter = knownFilters.some(filter => !filter.isDisplayedByDefault);
    const filtersToAdd = knownFilters.filter(filter => !chipItems.some(item => item.filter === filter));
    const isAddFilterDisabled = isDisabled || filtersToAdd.length === 0;
    const addFilterLabel = i18n?.addFilterButton || 'Add filter';
    const openFilter = chipItems.find(item => item.filter.key === open?.key && !item.isDisabled)?.filter;

    // The controls of the row, in DOM order: the chip of each filter and its clear button, then Add filter.
    // The Tab stop stays on the control that anchors the open popup
    const controls = [
        ...chipItems.flatMap(({ filter, hasValue, isDisabled: isChipDisabled }) => [
            {
                key: `chip:${filter.key}`,
                isSelected: filter === openFilter && (filter.isDisplayedByDefault || hasValue),
                isDisabled: isChipDisabled,
            },
            ...(hasValue
                ? [{
                        key: `clear:${filter.key}`,
                        isDisabled: isChipDisabled,
                    }]
                : []),
        ]),
        ...(hasAddFilter
            ? [{
                    key: 'add',
                    isSelected: Boolean(openFilter),
                    isDisabled: isAddFilterDisabled,
                }]
            : []),
    ];

    const apply = (filter: AnyFilter, value: unknown) => {
        const appliedValue = applied[filter.key];
        const isChanged = isDefined(filter, value) ? value !== appliedValue : isDefined(filter, appliedValue);
        // Rendered at once, to know where the focus goes: the chip, or Add filter when the chip leaves
        flushSync(() => {
            setOpen(null);
            if (isChanged) {
                const nextValues = Object.fromEntries(Object.entries({
                    ...applied,
                    [filter.key]: value,
                }).filter(([key, other]) => knownFilters.some(known => known.key === key && isDefined(known, other)))) as Partial<Values>;
                setUncontrolledValues(nextValues);
                onValuesChange?.(nextValues);
            }
        });
        // After the Popover, which gives the focus back in a microtask too
        queueMicrotask(() => (chips.current[filter.key] ?? addFilterRef.current)?.focus());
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
                {hasAddFilter && (
                    <CompositeItem
                        {...rovingItemProps}
                        ref={addFilterRef}
                        render={(
                            <Button
                                isDisabled={isAddFilterDisabled}
                                aria-expanded={isMenuOpen}
                                aria-haspopup="menu"
                                icon={<Filter/>}
                                label={addFilterLabel}
                                variant="outlined"
                                onClick={() => {
                                    setOpen(null);
                                    setIsMenuOpen(true);
                                }}
                            />
                        )}
                    />
                )}
            </Composite>
            {/* Outside the toolbar, whose keys would act on the controls of the menu and of the popup */}
            {hasAddFilter && (
                <AddFilterMenu
                    isDisplayed={isMenuOpen}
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
                    onClose={() => setIsMenuOpen(false)}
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
                    onClose={() => setOpen(null)}
                />
            )}
        </>
    );
};

Filters.displayName = 'Filters';

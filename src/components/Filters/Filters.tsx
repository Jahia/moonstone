import { Composite } from '@floating-ui/react';
import clsx from 'clsx';
import React, { useRef, useState } from 'react';

import { FilterChip } from './FilterChip';
import { FilterPopup } from './FilterPopup';
import { getInitialIndex, mergeHandlers, useRovingTabIndex } from '~/hooks';
import { warnOnce } from '~/utils/warnOnce';

import type { FiltersItem, FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

// Inside the component, the type of each value is not known
type AnyValues = Record<string, unknown>;
type AnyFilter = FiltersItem<AnyValues>;

type OpenPopup = {
    key: string;
    anchorEl: HTMLElement;
};

// Some fields, such as DateTimeInput, give null once emptied
const isDefined = (filter: AnyFilter, value: unknown) => value != null && filter.getValueLabels(value).length > 0;

const isPlain = (value: unknown): value is AnyValues =>
    Array.isArray(value) || (value instanceof Object && Object.getPrototypeOf(value) === Object.prototype);

const hasToJSON = (value: unknown): value is Date => typeof (value as Date)?.toJSON === 'function';

// A selector gives a new array, object or date, even when the user goes back to the applied value
const isSameValue = (a: unknown, b: unknown): boolean => {
    if (isPlain(a) && isPlain(b)) {
        const keys = Object.keys(a);
        return keys.length === Object.keys(b).length && keys.every(key => key in b && isSameValue(a[key], b[key]));
    }

    return hasToJSON(a) && hasToJSON(b) ? a.toJSON() === b.toJSON() : Object.is(a, b);
};

export const Filters = <Values extends object>({
    filters,
    values,
    defaultValues,
    onValuesChange,
    isDisabled = false,
    i18n,
    className,
    ...props
}: FiltersProps<Values>) => {
    const rovingTabIndex = useRovingTabIndex();
    const [uncontrolledValues, setUncontrolledValues] = useState(defaultValues ?? {});
    const [open, setOpen] = useState<OpenPopup | null>(null);
    const toolbarRef = useRef<HTMLDivElement>(null);
    const chips = useRef<Record<string, HTMLButtonElement | null>>({});

    const applied = (values ?? uncontrolledValues) as AnyValues;
    const knownFilters = (filters as unknown as AnyFilter[]).filter((filter, index, all) => {
        const isFirst = all.findIndex(({ key }) => key === filter.key) === index;
        if (!isFirst) {
            warnOnce(`Filters.key.${filter.key}`, `Filters: several filters have the key "${filter.key}", only the first one is shown`);
        }

        return isFirst;
    });
    const chipItems = knownFilters
        .map(filter => ({
            filter,
            hasValue: isDefined(filter, applied[filter.key]),
            isDisabled: isDisabled || Boolean(filter.isDisabled),
        }))
        .filter(({ filter, hasValue }) => filter.isDisplayedByDefault || hasValue);
    const openFilter = chipItems.find(item => item.filter.key === open?.key && !item.isDisabled)?.filter;
    // The chip left or was disabled: its popup must not open again when the chip comes back
    if (open && !openFilter) {
        setOpen(null);
    }

    // The controls of the row, in DOM order: the chip of each filter, then its clear button
    const controls = chipItems.flatMap(({ filter: { key }, hasValue, isDisabled: isChipDisabled }) => [
        {
            key: `chip:${key}`,
            // The Tab stop stays on the chip of the open popup
            isSelected: key === openFilter?.key,
            isDisabled: isChipDisabled,
        },
        ...(hasValue
            ? [{
                    key: `clear:${key}`,
                    isDisabled: isChipDisabled,
                }]
            : []),
    ]);

    const report = (filter: AnyFilter, value: unknown) => {
        const nextValues = Object.fromEntries(knownFilters
            .map(other => [other, other === filter ? value : applied[other.key]] as const)
            .filter(([other, otherValue]) => isDefined(other, otherValue))
            .map(([other, otherValue]) => [other.key, otherValue])) as Partial<Values>;
        setUncontrolledValues(nextValues);
        onValuesChange?.(nextValues);
    };

    const isChanged = (filter: AnyFilter, value: unknown) => {
        const appliedValue = applied[filter.key];
        return isDefined(filter, value) ? !isSameValue(value, appliedValue) : isDefined(filter, appliedValue);
    };

    const clear = (filter: AnyFilter) => {
        // The clear button leaves with the value, and so does a chip that is not shown from the start: the focus moves first
        const target = filter.isDisplayedByDefault
            ? filter
            : chipItems.find(item => item.filter !== filter && !item.isDisabled)?.filter;
        (chips.current[target?.key] ?? toolbarRef.current).focus();
        report(filter, undefined);
    };

    const apply = (filter: AnyFilter, value: unknown) => {
        if (isChanged(filter, value)) {
            if (isDefined(filter, value)) {
                report(filter, value);
            } else {
                clear(filter);
            }
        }

        setOpen(null);
    };

    return (
        <>
            <Composite
                {...rovingTabIndex.getCompositeProps(getInitialIndex(controls), controls.map(({ key }) => key))}
                ref={toolbarRef}
                render={compositeProps => (
                    <div
                        aria-label={i18n?.toolbarLabel || 'Filters'}
                        role="toolbar"
                        tabIndex={-1}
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
                        onClear={() => clear(filter)}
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
            </Composite>
            {/* Outside the toolbar, whose keys would act on the controls of the popup */}
            {openFilter && (
                <FilterPopup
                    isChanged={value => isChanged(openFilter, value)}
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

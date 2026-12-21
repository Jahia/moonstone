import clsx from 'clsx';
import React, { useState } from 'react';

import { Button } from '~/components/Button';
import { Popover } from '~/components/Popover';
import { Tooltip } from '~/components/Tooltip';
import { shouldIgnoreKey } from '~/hooks';
import { ChevronDown, Close } from '~/icons';

import type { FiltersCloseReason, FiltersItem } from './Filters.types';

import styles from './Filters.module.scss';

type FilterChipProps = {
    filter: FiltersItem;
    hasValue: boolean;
    clearLabel: string;
    isOpen: boolean;
    isDisabled: boolean;
    buttonRef: React.RefCallback<HTMLButtonElement>;
    onToggle: (event: React.MouseEvent) => void;
    onClose: (reason: FiltersCloseReason) => void;
    onClear: (event: React.MouseEvent | React.KeyboardEvent) => void;
};

/**
 * The chip of one filter and its popup. Internal: Filters renders it
 */
export const FilterChip = ({
    filter,
    hasValue,
    clearLabel,
    isOpen,
    isDisabled,
    buttonRef,
    onToggle,
    onClose,
    onClear,
}: FilterChipProps) => {
    // The chip anchors its popup. It is in a state, so that the popup renders once the chip is in the DOM
    const [chip, setChip] = useState<HTMLSpanElement | null>(null);
    const { label, content } = filter;
    // A filter can have a value with no text, such as a toggle
    const valueLabel = hasValue ? filter.valueLabel : undefined;
    const hasClear = hasValue && Boolean(filter.onClear);
    // A filter with no popup is a toggle button, pressed while it has a value
    const isToggle = Boolean(filter.onToggle);

    // Escape closes the popup from the two buttons of the chip, which keep the popup open while they have the focus
    const closeOnEscape = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && isOpen && !shouldIgnoreKey(e)) {
            e.stopPropagation();
            onClose('escape');
        }
    };

    const chipButton = (
        <Button
            isDisabled={isDisabled}
            aria-expanded={isToggle ? undefined : isOpen}
            aria-haspopup={isToggle ? undefined : 'dialog'}
            aria-pressed={isToggle ? hasValue : undefined}
            className={styles.filters_chipButton}
            iconEnd={isToggle ? undefined : <ChevronDown/>}
            label={valueLabel ? <><strong>{label}:</strong> {valueLabel}</> : label}
            ref={buttonRef}
            variant="outlined"
            onClick={onToggle}
            onKeyDown={(e) => {
                closeOnEscape(e);
                // Delete and Backspace clear a filled chip, as on a Tag
                if ((e.key === 'Delete' || e.key === 'Backspace') && hasClear && !e.repeat && !shouldIgnoreKey(e)) {
                    e.preventDefault();
                    onClear(e);
                }
            }}
        />
    );

    return (
        <>
            <span
                className={clsx(styles.filters_chip, hasValue ? styles.filled : styles.empty, hasClear && styles.withClear)}
                ref={setChip}
            >
                {/* The tooltip shows the full text of a value that the chip cuts */}
                {valueLabel ? <Tooltip className={styles.filters_chipTooltip} label={`${label}: ${valueLabel}`}>{chipButton}</Tooltip> : chipButton}
                {hasClear && (
                    <Tooltip className={styles.filters_clearTooltip} label={clearLabel}>
                        <Button
                            isDisabled={isDisabled}
                            aria-label={clearLabel}
                            className={styles.filters_clearButton}
                            icon={<Close/>}
                            variant="outlined"
                            onClick={onClear}
                            onKeyDown={closeOnEscape}
                        />
                    </Tooltip>
                )}
            </span>
            {isOpen && chip && (
                <Popover anchor={chip} title={label} onClose={onClose}>
                    {typeof content === 'function' ? content({ close: () => onClose('content') }) : content}
                </Popover>
            )}
        </>
    );
};

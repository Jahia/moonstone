import { CompositeItem } from '@floating-ui/react';
import clsx from 'clsx';
import React from 'react';

import { Button } from '~/components/Button';
import { Tooltip } from '~/components/Tooltip';
import { rovingItemProps } from '~/hooks';
import { ChevronDown, Close } from '~/icons';

import type { FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

type FilterChipProps = Pick<FiltersProps<object>, 'i18n'> & {
    chipRef: React.RefCallback<HTMLButtonElement>;
    label: string;
    valueLabels: ReadonlyArray<string>;
    isOpen: boolean;
    isDisabled: boolean;
    onClick: React.MouseEventHandler;
    onClear: () => void;
};

/** The chip of one filter and its clear button. Internal: Filters renders it */
export const FilterChip = ({
    chipRef,
    label,
    valueLabels,
    isOpen,
    isDisabled,
    i18n,
    onClick,
    onClear,
}: FilterChipProps) => {
    const hasValue = valueLabels.length > 0;
    const texts: Record<string, string> = {
        name: label,
        value: valueLabels.join(', '),
    };
    const fill = (template: string) => template.replace(/{{(name|value)}}/g, (_match, key: string) => texts[key]);
    const chipText = hasValue ? fill(i18n?.filledFilter || '{{name}}: {{value}}') : label;

    // Tooltip renders any node: this one lets the styles hide the bubble. Removing Tooltip would mount the button again, and its popup would lose it
    const tooltipLabel = <span className={isOpen ? styles.filters_tooltipHidden : undefined}>{chipText}</span> as unknown as string;

    return (
        <span className={clsx(styles.filters_chip, hasValue && styles.filled)}>
            <Tooltip className={styles.filters_chipTooltip} label={tooltipLabel}>
                <CompositeItem
                    {...rovingItemProps}
                    ref={chipRef}
                    render={(
                        <Button
                            isDisabled={isDisabled}
                            aria-expanded={isOpen}
                            aria-haspopup="dialog"
                            className={styles.filters_chipButton}
                            iconEnd={<ChevronDown/>}
                            label={chipText}
                            variant="outlined"
                            onClick={onClick}
                        />
                    )}
                />
            </Tooltip>
            {hasValue && (
                <CompositeItem
                    {...rovingItemProps}
                    render={(
                        <Button
                            isDisabled={isDisabled}
                            aria-label={fill(i18n?.clearFilterButton || 'Clear the {{name}} filter')}
                            className={styles.filters_clearButton}
                            icon={<Close/>}
                            variant="outlined"
                            onClick={onClear}
                        />
                    )}
                />
            )}
        </span>
    );
};

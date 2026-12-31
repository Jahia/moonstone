import { CompositeItem } from '@floating-ui/react';
import clsx from 'clsx';
import React from 'react';

import { Button } from '~/components/Button';
import { Tooltip } from '~/components/Tooltip';
import { Typography } from '~/components/Typography';
import { rovingItemProps } from '~/hooks';
import { ChevronDown, Close } from '~/icons';

import type { FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

// From this number of values, a chip shows the first one and the count of the others
const COUNT_FROM = 3;

type FilterChipProps = Pick<FiltersProps<object>, 'i18n'> & {
    chipRef: React.RefCallback<HTMLButtonElement>;
    label: string;
    valueLabels: ReadonlyArray<string>;
    isOpen: boolean;
    isDisabled: boolean;
    onClick: React.MouseEventHandler;
    onClear: () => void;
};

// Outside the label of the button, so that the count stays visible when the label is cut
const CountAndChevron = ({ count, ...props }: React.ComponentProps<typeof ChevronDown> & { count: number }) => (
    <>
        {count > 0 && <Typography aria-hidden="true" component="span" variant="button">{`+${count}`}</Typography>}
        <ChevronDown {...props}/>
    </>
);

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
    const fill = (template: string, value = '') => template.replace(/{{(name|value)}}/g, (_match, key: string) => (key === 'name' ? label : value));
    const getText = (labels: ReadonlyArray<string>) => (hasValue ? fill(i18n?.filledFilter || '{{name}}: {{value}}', labels.join(', ')) : label);
    const fullText = getText(valueLabels);
    const hiddenCount = valueLabels.length < COUNT_FROM ? 0 : valueLabels.length - 1;

    // Tooltip renders any node: this one lets the styles hide the bubble. Removing Tooltip would mount the button again, and its popup would lose it
    const tooltipLabel = <span className={isOpen ? styles.filters_tooltipHidden : undefined}>{fullText}</span> as unknown as string;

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
                            aria-label={fullText}
                            className={styles.filters_chipButton}
                            iconEnd={<CountAndChevron count={hiddenCount}/>}
                            label={hiddenCount > 0 ? getText(valueLabels.slice(0, 1)) : fullText}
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

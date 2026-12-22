import type React from 'react';

export type CollectionBarProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'className' | 'children'> & {
    /**
     * Accessible name of the bar, which names the set of items it acts on, such as 'History filters'
     */
    'aria-label': string;
} & {
    /**
     * Blocks at the start of the bar, such as Filters
     */
    start?: React.ReactNode;

    /**
     * Blocks at the end of the bar, such as ColumnChooser
     */
    end?: React.ReactNode;

    /**
     * Additional classname
     */
    className?: string;
};

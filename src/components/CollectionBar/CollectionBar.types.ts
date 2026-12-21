import type React from 'react';

export type CollectionBarProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'className' | 'children'> & {
    /**
     * Accessible name of the bar, which names the set of items it filters, such as 'History filters'
     */
    'aria-label': string;
} & {
    /**
     * Blocks at the start of the bar, in your order, such as Filters. Every block can go here
     */
    children?: React.ReactNode;

    /**
     * Blocks pushed to the end of the bar, such as a SearchInput or a ColumnChooser. Leave it out to keep every block at the start
     */
    end?: React.ReactNode;

    /**
     * Additional class name
     */
    className?: string;
};

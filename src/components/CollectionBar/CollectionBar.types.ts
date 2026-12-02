import type React from 'react';

export type CollectionBarProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'className' | 'children'> & {
    /**
     * Blocks at the start of the bar, in your order, such as Filters. Every block can go here
     */
    children?: React.ReactNode;

    /**
     * Blocks pushed to the end of the bar, such as a SearchInput or a ColumnChooser. Leave it out to keep every block at the start
     */
    end?: React.ReactNode;

    /**
     * Width of a SearchInput placed in the bar, as a CSS width such as `'240px'` or `'clamp(140px, 30vw, 320px)'`.
     * Without it, the SearchInput takes the width of its content
     */
    searchInputWidth?: string;

    /**
     * Additional class name
     */
    className?: string;
};

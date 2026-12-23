import type React from 'react';

export type CollectionBarProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'className' | 'children'> & {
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

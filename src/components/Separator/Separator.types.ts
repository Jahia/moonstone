export const separatorVariants = ['horizontal', 'vertical'] as const;
export const separatorSizes = ['medium', 'large', 'full'] as const;

export type SeparatorProps = Omit<React.ComponentPropsWithoutRef<'hr'>, 'className'> & {
    /**
     * The orientation of the separator
     * @default 'horizontal'
     */
    variant?: typeof separatorVariants[number];

    /**
     * The margin applied around the separator
     * @default 'small'
     */
    spacing?: 'none' | 'small' | 'medium' | 'big';

    /**
     * How much of the container's width (or height, when vertical) the separator spans
     * @default 'full'
     */
    size?: typeof separatorSizes[number];

    /**
     * Hide the separator if it is the firstChild, lastChild, onlyChild or firstOrLastChild
     * If you don't pass this property then the separator will always be visible
     */
    invisible?: 'firstChild' | 'lastChild' | 'onlyChild' | 'firstOrLastChild';

    /**
     * Additional classname
     */
    className?: string;
};

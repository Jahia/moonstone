import React from 'react';

export const chipColors = ['default', 'accent', 'success', 'warning', 'danger', 'reassuring', 'light'] as const;
export const chipVariants = ['default', 'bright'] as const;

export type ChipProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'className'> & {
    /**
     * Chip label
     */
    label?: string;
    /**
     * Chip color
     * @default 'default'
     */
    color?: typeof chipColors[number];
    /**
     * Color variant
     * @default 'default'
     */
    variant?: typeof chipVariants[number];
    /**
     * Chip icon
     */
    icon?: React.ReactElement;
    /**
     * Additional classname
     */
    className?: string;
    /**
     * Whether the component should be disabled
     */
    isDisabled?: boolean;
};

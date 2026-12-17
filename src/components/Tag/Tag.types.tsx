import React from 'react';

export const tagSizes = ['small', 'medium'] as const;

export type TagProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'className'> & {
    /**
     * Label display in the tag
     */
    label: string;

    /**
     * Value of the tag
     */
    value: string;

    /**
     * Additional classname
     */
    className?: string;

    /**
     * Function triggered when the tag is clicked
     */
    onClick: (event: React.MouseEvent, value: string) => void;

    /**
     * Tag size
     * @default 'medium'
     */
    size?: typeof tagSizes[number];

    /**
     * Whether the component should be disabled
     */
    isDisabled?: boolean;
};

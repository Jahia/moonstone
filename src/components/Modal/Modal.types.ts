import type { ReactElement } from 'react';

export const modalSizes = ['small', 'medium', 'large', 'full'] as const;

export type ModalProps = Omit<React.ComponentPropsWithRef<'div'>, 'className' | 'children'> & {

    /**
     * Modal's children
     */
    children: ReactElement;

    /**
     * Modal's visibility
     */
    isOpen: boolean;

    /**
     * Modal's onChange function
     */
    onOpenChange?: (open: boolean) => void;

    /**
     * Size of the Modal
     * @default 'medium'
     */
    size?: typeof modalSizes[number];

    /**
     * Additional classname
     */
    className?: string;
};

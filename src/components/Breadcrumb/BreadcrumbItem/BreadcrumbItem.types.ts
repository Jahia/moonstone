import type { ButtonProps } from '~/components/Button/Button.types';
import type { RootAttributes } from '~/types/DataAttributes.types';

export type BreadcrumbItemProps = Omit<ButtonProps, 'variant' | 'size' | 'label'> & RootAttributes & {
    /**
     * Name of the page or section the item leads to.
     */
    label?: string;
};

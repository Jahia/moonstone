import React, {ReactNode} from 'react';
import type {PolymorphicPropsWithRef} from '~/types/Polymorphic.types';
import type {BasicPaperProps} from '~/components/Paper/Paper.types';

// Inherits future Paper props without needing manual updates here.
type PaperCustomProps = Omit<BasicPaperProps, 'children' | 'className'>;

export type BasicDrawerProps = PaperCustomProps & {
    /**
     * Content of the Drawer
     */
    children?: ReactNode;

    /**
     * Whether the Drawer is open. A Drawer rendered open shows at once, with no slide-in: to animate the opening, keep the Drawer rendered and set `isOpen`.
     */
    isOpen?: boolean;

    /**
     * Additional classname
     */
    className?: string;
};

export type DrawerProps<C extends React.ElementType> = PolymorphicPropsWithRef<C, BasicDrawerProps>;

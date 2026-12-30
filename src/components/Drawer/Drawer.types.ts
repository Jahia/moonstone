import React from 'react';

import type { ReactNode } from 'react';
import type { BasicPaperProps } from '~/components/Paper/Paper.types';
import type { PolymorphicPropsWithRef } from '~/types/Polymorphic.types';

// Inherits future Paper props without needing manual updates here.
type PaperCustomProps = Omit<BasicPaperProps, 'children' | 'className'>;

export type BasicDrawerProps = PaperCustomProps & {
    /**
     * Content of the Drawer
     */
    children?: ReactNode;

    /**
     * Whether the Drawer is open. A Drawer rendered open shows at once, with no slide-in: to animate the opening, keep the Drawer rendered and set `isOpen`.
     * @default false
     */
    isOpen?: boolean;

    /**
     * Called with `false` when Escape is pressed inside the Drawer. Escape closes the Drawer only when this callback is set.
     */
    onOpenChange?: (open: boolean) => void;

    /**
     * Additional classname
     */
    className?: string;
};

export type DrawerProps<C extends React.ElementType> = PolymorphicPropsWithRef<C, BasicDrawerProps>;

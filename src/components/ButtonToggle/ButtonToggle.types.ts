import React from 'react';

export const buttonToggleSizes = ['default', 'big'] as const;
export type ButtonToggleSize = typeof buttonToggleSizes[number];

type BasicProps = Omit<React.ComponentPropsWithRef<'button'>, 'className' | 'onClick' | 'color' | 'onChange'> & {
    /**
     * Button label
     */
    label?: React.ReactNode;

    /**
     * Size of the button.
     * @default 'default'
     */
    size?: ButtonToggleSize;

    /**
     * Optional icon element to render on the left of the label or without label
     */
    iconStart?: React.ReactElement;

    /**
     * Optional icon element to render on the right of the label, it's only display when a label is provided
     */
    iconEnd?: React.ReactElement;

    /**
     * Is button disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Is button color reversed
     * @default false
     */
    isReversed?: boolean;

    /**
     * Is button loading
     * @default false
     */
    isLoading?: boolean;

    /**
     * Additional classname
     */
    className?: string;

    /**
     * Function trigger on change
     */
    onChange?: (event: React.MouseEvent, isPressed: boolean) => void;

    /**
     * Function trigger on click
     */
    onClick?: React.MouseEventHandler;
};

type ControlledProps = {
    /**
     * Is button pressed
     */
    isPressed: boolean;
};

type UncontrolledProps = {
    /**
     * Is button pressed by default
     * @default false
     */
    defaultPressed?: boolean;
};

export type ButtonToggleProps = BasicProps & Partial<ControlledProps> & Partial<UncontrolledProps>;
export type ControlledButtonToggleProps = BasicProps & ControlledProps;
export type UncontrolledButtonToggleProps = BasicProps & UncontrolledProps;

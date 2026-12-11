import React from 'react';

import type { DataAttributes } from '~/types/DataAttributes.types';

export const baseInputSizes = ['default', 'big'] as const;
export const baseInputVariants = ['text', 'search', 'outlined', 'ghost'] as const;

type BasicBaseInputProps = Omit<React.ComponentPropsWithRef<'input'>, 'size' | 'value' | 'role' | 'placeholder' | 'className'> & DataAttributes & {
    /**
     * ID of the input
     */
    id?: string;

    /**
     * Role of the input
     */
    role?: string;

    /**
     * Initial placeholder text to appear in the input field
     */
    placeholder?: string;

    /**
     * Whether the component should be disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Whether the input should be read-only. It's still submittable.
     * @default false
     */
    isReadOnly?: boolean;

    /**
     * Whether the input should be focused when displayed.
     * @default false
     */
    focusOnField?: boolean;

    /**
     * Additional classname
     */
    className?: string;

    /**
     * Whether the size of the input should be default or big
     * @default 'default'
     */
    size?: typeof baseInputSizes[number];

    /**
     * Which icon to use at the beginning of the input
     */
    icon?: React.ReactElement;

    /**
     * Visual style of the field.
     * @deprecated Use SearchInput instead of `search`, and Input instead of `text`. `ghost` will be removed: a field is always outlined.
     * @default 'outlined'
     */
    variant?: typeof baseInputVariants[number];

    /**
     * Whether the input should have a clear button. If onClear is not specified, clear button will set the value to empty value
     */
    isShowClearButton?: boolean;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * Accessible name of the clear button
         * @default 'Reset'
         */
        clearButton?: string;
    };

    /**
     * Component(s) to render before the input field.
     */
    prefixComponents?: React.ReactElement[];

    /**
     * Component(s) to render after the input field.
     */
    postfixComponents?: React.ReactElement[];

    /**
     * Function
     */
    onClick?: React.MouseEventHandler;

    /**
     * @deprecated Use `onKeyUp` instead.
     */
    onKeyPress?: React.KeyboardEventHandler;

    /**
     * Function
     */
    onKeyUp?: React.KeyboardEventHandler;

    /**
     * Function - when passed in, the Cancel icon appears at the end of the input and its click event is passed back when the Cancel icon is clicked
     */
    onClear?: React.MouseEventHandler;

    /**
     * Function triggered on change of the input value
     */
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;

    /**
     * Function triggered on blur of the input, when the focus leaves it
     */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;

    /**
     * Function triggered on focus of the input
     */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
};

type ControlledProps = {
    /**
     * Value to exist in the input field. Define the component as controlled when it set. (Controlled)
     */
    value: string;
};

type UncontrolledProps = {
    /**
     * Default value when the component is rendered (Uncontrolled)
     */
    defaultValue?: string;

    /**
     * Function to use to filter the value
     */
    filterFunction?: (...args: unknown[]) => string;

    /**
     * Allows input value to be negative
     */
    allowNegative?: boolean;

    /**
     * Allows input value to be decimal
     */
    allowDecimal?: boolean;

    /**
     * Character to use as a separator
     * @default '.'
     */
    separator?: '.' | ',';
};

export type BaseInputProps = BasicBaseInputProps & Partial<ControlledProps> & Partial<UncontrolledProps>;
export type ControlledBaseInputProps = BasicBaseInputProps & ControlledProps;
export type UncontrolledBaseInputProps = BasicBaseInputProps & UncontrolledProps;

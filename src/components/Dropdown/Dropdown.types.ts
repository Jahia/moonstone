import React from 'react';

import type { TreeViewData } from '~/components/TreeView/TreeView.types';

export const dropdownVariants = ['ghost', 'outlined'] as const;
export const dropdownSizes = ['small', 'medium'] as const;

type DropdownVariant = typeof dropdownVariants[number];

type DropdownSize = typeof dropdownSizes[number];

type DropdownImageSize = 'small' | 'big';

export type DropdownDataOption = {
    label: string;
    description?: string;
    value?: string;
    isDisabled?: boolean;
    iconStart?: React.ReactElement;
    iconEnd?: React.ReactElement;
    attributes?: React.HTMLAttributes<HTMLElement>;
    image?: React.ReactElement;
    imageSize?: DropdownImageSize;
};

export type DropdownDataGrouped = {
    groupLabel: string;
    options: DropdownDataOption[];
};

export type DropdownData = DropdownDataOption[] | DropdownDataGrouped[];
export type DropdownDataTree = TreeViewData[];

export type HandleSelect = (e: React.MouseEvent | React.KeyboardEvent, item?: DropdownDataOption) => void;

/**
 * Common props shared by all dropdown variants
 */
export type BaseDropdownProps = {
    /**
     * Accessible name of the trigger
     * @default the label, else the label of the selected option, else the placeholder
     */
    'aria-label'?: string;

    /**
     * Id of the element that names the trigger. It replaces the label of a surrounding Field
     */
    'aria-labelledby'?: string;
    // The quoted keys stay in their own object, or quote-props quotes every key of the type
} & {
    /**
     * Text for dropdown, when no value is selected
     */
    placeholder?: string;

    /**
     * Text shown in the field in place of the selected value.
     * @deprecated Use `placeholder` instead. Once a value is selected, its label shows on its own.
     */
    label?: string;

    /**
     * Icon displays before the dropdown's label
     */
    icon?: React.ReactElement;

    /**
     * Dropdown's variants
     * @default 'ghost'
     */
    variant?: DropdownVariant;

    /**
     * Dropdown's sizes
     * @default 'medium'
     */
    size?: DropdownSize;

    /**
     * Size of images to show in the Dropdown
     */
    imageSize?: DropdownImageSize;

    /**
     * Whether the component should be disabled
     */
    isDisabled?: boolean;

    /**
     * Whether the dropdown is loading
     */
    isLoading?: boolean;

    /**
     * Whether the Menu within the Dropdown has a search input
     * Autosearch is enabled if undefined
     * Autosearch is when search input is automatically added in the dropdown when autoAddSearchLimit is reached
     * @see autoAddSearchLimit
     */
    hasSearch?: boolean;

    /**
     * Autosearch is triggered when data items exceed this limit
     * Applies only when autosearch is enabled, that is when `hasSearch` is undefined.
     * Autosearch is when search input is automatically added in the dropdown
     * @default 7
     */
    autoAddSearchLimit?: number;

    /**
     * The text to display if the Dropdown Menu has a search input and the search doesn't have any results
     * @default 'No results found.'
     */
    searchEmptyText?: string;

    /**
     * Additional classname
     */
    className?: string;

    /**
     * Function - when passed in, the Clear icon appears at the end of the input and its click event is passed back when the Clear icon is clicked
     */
    onClear?: React.MouseEventHandler;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * Accessible name of the clear button
         * @default 'Reset'
         */
        clearButton?: string;
        /**
         * Accessible name of the search input of the menu
         * @default 'Search'
         */
        searchLabel?: string;
    };

    /**
     * Function triggered on focus of the checkbox value
     */
    onFocus?: React.FocusEventHandler;

    /**
     * Function triggered when the checkbox value loses focus
     */
    onBlur?: React.FocusEventHandler;

    /**
     * Function trigger on change with the current option as param
     * @param {object} event - Mouse event
     * @param {object} item - The current item selected
     */
    onChange?: (event: React.MouseEvent, item: DropdownDataOption) => void;
};

/**
 * Props when using regular data (not tree)
 */
type WithDataProps = {
    /**
     * Content of the dropdown
     */
    data: DropdownData;

    /**
     * Not allowed when using regular data
     */
    treeData?: never;
};

/**
 * Props when using tree data
 */
type WithTreeDataProps = {
    /**
     * Not allowed when using tree data
     */
    data?: never;

    /**
     * Content of the dropdown, if tree
     */
    treeData: DropdownDataTree;
};

/**
 * Props for single value dropdown
 */
type SingleValueProps = {
    /**
     * Value of the dropdown (single selection)
     */
    value: string;

    /**
     * Not allowed in single selection mode
     */
    values?: never;

};

/**
 * Props for multiple values dropdown
 */
type MultipleValuesProps = {
    /**
     * Not allowed in multiple selection mode
     */
    value?: never;

    /**
     * Values of the dropdown (multiple selection)
     */
    values: string[];
};

/**
 * Dropdown component props
 * - Use either `value` for single selection OR `values` for multiple selection
 * - Use either `data` for regular dropdown OR `treeData` for tree dropdown
 * Using both will result in a TypeScript error
 */
export type DropdownProps = BaseDropdownProps & (
     (SingleValueProps | MultipleValuesProps)
     & (WithTreeDataProps | WithDataProps)
);

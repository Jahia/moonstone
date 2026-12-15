import type React from 'react';

/**
 * What the function form of the content of a filter receives
 */
export type FiltersContentContext = {
    /**
     * Closes the popup and gives the focus back to the chip.
     * Call it first in content that opens its own dialog, so that the dialog is not hidden behind the popup
     */
    close: () => void;
};

/**
 * Why the popup of a filter closed: `escape`, `outside` (a click outside, such as on another chip, or the focus that leaves it),
 * `chip` (a click on its chip) or `content` (the `close` of its content)
 */
export type FiltersCloseReason = 'escape' | 'outside' | 'chip' | 'content';

/**
 * One filter, shown as a chip that opens a popup
 */
export type FiltersItem = {
    /**
     * Unique key of the filter
     */
    key: string;

    /**
     * Name of the filter, on the chip, as the title of its popup, and in the Add filter menu
     */
    label: string;

    /**
     * Text of the applied value, after the name. Leave it empty when the filter has no value
     */
    valueLabel?: string;

    /**
     * Controls that edit the value, such as an Input or a CheckboxGroup. The chip opens them in a popup.
     * The function form gets a `close`
     */
    content: React.ReactNode | ((context: FiltersContentContext) => React.ReactNode);

    /**
     * Whether the chip shows only once the user adds it with Add filter: then while its popup is open or while it has a value
     * @default false
     */
    isAddable?: boolean;

    /**
     * Icon of the filter in the Add filter menu
     */
    iconStart?: React.ReactElement;

    /**
     * Whether the chip and its clear button are disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Called when the user clicks the clear button, shown while the filter has a value, or presses Delete or Backspace on the chip.
     * Without it, the chip shows no clear button
     * @param event - The click on the clear button, or the key pressed on the chip.
     */
    onClear?: (event: React.MouseEvent | React.KeyboardEvent) => void;

    /**
     * Called when the popup of the filter closes, such as to apply or discard a draft that its content holds
     * @param reason - Why the popup closed: `escape`, `outside`, `chip` or `content`.
     */
    onClose?: (reason: FiltersCloseReason) => void;
};

export type FiltersProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'children' | 'className'> & {
    /**
     * Filters, in the order of their chips. Put the filters that are `isAddable` last
     */
    filters: ReadonlyArray<FiltersItem>;

    /**
     * Called when the user clicks Clear all. Clear the value of every filter there: the component holds no value.
     * The button shows while a filter has a value. Without it, there is no Clear all button
     * @param event - The click on the button.
     */
    onClearAll?: (event: React.MouseEvent) => void;

    /**
     * Whether every chip and Add filter are disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * Label of the button that adds a filter, and accessible name of its menu
         * @default 'Add filter'
         */
        addFilter?: string;
        /**
         * Label of the button that clears every filter
         * @default 'Clear all'
         */
        clearAll?: string;
        /**
         * aria-label and tooltip of the clear button of a chip, where `{{name}}` stands for the name of the filter
         * @default 'Clear the {{name}} filter'
         */
        clearFilter?: string;
        /**
         * Text that screen readers announce once Clear all has cleared the filters
         * @default 'Filters cleared'
         */
        filtersCleared?: string;
    };

    /**
     * Additional class name
     */
    className?: string;
};

import type React from 'react';
import type { NumberInputProps } from '~/components/Input/NumberInput/NumberInput.types';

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

type FiltersItemBase = {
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
     * Whether the filter has a value. Set it for a filter whose value has no text, such as a filter that is on or off
     * @default true when `valueLabel` is not empty
     */
    hasValue?: boolean;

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
};

type FiltersPopupItem = FiltersItemBase & {
    /**
     * Controls that edit the value, such as an Input or a CheckboxGroup. The chip opens them in a popup.
     * The function form gets a `close`
     */
    content: React.ReactNode | ((context: FiltersContentContext) => React.ReactNode);

    /**
     * Called when the popup of the filter closes, such as to apply or discard a draft that its content holds
     * @param reason - Why the popup closed: `escape`, `outside`, `chip` or `content`.
     */
    onClose?: (reason: FiltersCloseReason) => void;

    onToggle?: never;
};

type FiltersToggleItem = FiltersItemBase & {
    /**
     * Called when the user presses the chip, or picks the filter in the Add filter menu. Give it in place of `content`,
     * for a filter that is on or off: the chip is then a toggle button with no popup, pressed while `hasValue` is true
     * @param event - The click on the chip, or on the item of the menu.
     */
    onToggle: (event: React.MouseEvent) => void;

    content?: never;
    onClose?: never;
};

/**
 * One filter, shown as a chip: a chip that opens a popup with `content`, or a toggle button with `onToggle`
 */
export type FiltersItem = FiltersPopupItem | FiltersToggleItem;

/**
 * What every factory of a filter takes from the filter it builds
 */
type FiltersFactoryItem = Pick<FiltersItemBase, 'key' | 'label' | 'isAddable' | 'iconStart' | 'isDisabled'>;

/**
 * One option of a filter built by `optionsFilter`
 */
export type FiltersOption = {
    /**
     * Value of the option, in the value of the filter
     */
    value: string;

    /**
     * Name of the option, in the popup and on the chip
     */
    label: string;
};

export type DateFilterParams = FiltersFactoryItem & {
    /**
     * Date of the filter, as an ISO date such as `'2026-06-19'`. An empty text: the filter has no value
     */
    value: string;

    /**
     * BCP 47 locale of the field and of the date on the chip, such as `'fr-FR'`
     * @default the locale of the browser
     */
    locale?: string;

    /**
     * Called when the user picks a date, or clears the filter
     * @param value - The date, as an ISO date. It is empty after a clear.
     */
    onChange: (value: string) => void;
};

/**
 * The two dates of a filter built by `dateRangeFilter`
 */
export type FiltersDateRange = {
    /**
     * First date of the period, as an ISO date such as `'2026-06-19'`. An empty text: the period has no start
     */
    from: string;

    /**
     * Last date of the period, as an ISO date. An empty text: the period has no end
     */
    to: string;
};

export type DateRangeFilterParams = FiltersFactoryItem & {
    /**
     * Dates of the filter
     */
    value: FiltersDateRange;

    /**
     * BCP 47 locale of the fields and of the dates on the chip, such as `'fr-FR'`
     * @default the locale of the browser
     */
    locale?: string;

    /**
     * Labels of the two fields. The chip shows the label of a field before its date when the other date is empty
     */
    i18n?: {
        /**
         * Label of the field of the first date
         * @default 'From'
         */
        from?: string;
        /**
         * Label of the field of the last date
         * @default 'To'
         */
        to?: string;
    };

    /**
     * Called when the user picks a date, or clears the filter
     * @param value - The two dates. Both are empty after a clear.
     */
    onChange: (value: FiltersDateRange) => void;
};

export type NumberFilterParams = FiltersFactoryItem & Pick<NumberInputProps, 'allowDecimal' | 'allowNegative' | 'max' | 'min' | 'separator' | 'step'> & {
    /**
     * Number of the filter, as the text of its field. An empty text: the filter has no value
     */
    value: string;

    /**
     * Called when the user types in the field, or clears the filter
     * @param value - The text of the field. It is empty after a clear.
     */
    onChange: (value: string) => void;
};

export type OptionsFilterParams = FiltersFactoryItem & {
    /**
     * Options of the filter, in the order of their checkboxes
     */
    options: ReadonlyArray<FiltersOption>;

    /**
     * Values of the checked options
     */
    value: ReadonlyArray<string>;

    /**
     * Called when the user checks or unchecks an option, or clears the filter
     * @param value - The values of the checked options. It is empty after a clear.
     */
    onChange: (value: string[]) => void;
};

export type TextFilterParams = FiltersFactoryItem & {
    /**
     * Text of the filter
     */
    value: string;

    /**
     * Called when the user types in the field, or clears the filter
     * @param value - The text of the field. It is empty after a clear.
     */
    onChange: (value: string) => void;
};

export type ToggleFilterParams = FiltersFactoryItem & {
    /**
     * Whether the filter is on
     */
    value: boolean;

    /**
     * Called when the user presses the chip, picks the filter in the Add filter menu, or clears the filter
     * @param value - Whether the filter is on. It is false after a clear.
     */
    onChange: (value: boolean) => void;
};

export type FiltersProps = Omit<React.ComponentPropsWithoutRef<'div'>, 'children' | 'className'> & {
    /**
     * Filters, in the order of their chips. Put the filters that are `isAddable` last.
     * `dateFilter`, `dateRangeFilter`, `numberFilter`, `optionsFilter`, `textFilter` and `toggleFilter` each build a common filter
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

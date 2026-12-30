import type React from 'react';

/**
 * What the `selector` of a filter receives. `Filters` holds the value that the user edits, and reports it only on Apply
 */
export type FiltersSelectorContext<Value> = {
    /**
     * Value to show in the control: the applied value when the popup opens, or undefined when the filter has none
     */
    value: Value | undefined;

    /**
     * Call it when the user changes the value in the control. The filter applies it only on Apply
     * @param value - The new value, or undefined to empty it.
     */
    onChange: (value: Value | undefined) => void;
};

type FiltersItemOf<Key extends string, Value> = {
    /**
     * Unique key of the filter, which is also the key of its value in `values`
     */
    key: Key;

    /**
     * Name of the filter, on its chip and as the title of its popup
     */
    label: string;

    /**
     * Texts of the value on the chip, such as `['published', 'modified']`. An empty list means that the filter has no value:
     * while a text loads, return the raw value
     * @param value - The applied value of the filter.
     */
    getValueLabels: (value: Value) => ReadonlyArray<string>;

    /**
     * Control of the filter, such as an Input or a CheckboxGroup, shown in the popup above Cancel and Apply
     * @param context - The value to show in the control, and the function to call when it changes.
     */
    selector: (context: FiltersSelectorContext<Value>) => React.ReactNode;

    /**
     * Whether the value in the control can be applied, such as a start date before its end date. When it returns false,
     * Apply is disabled. Not called with an empty value, which clears the filter
     * @param value - The value in the control.
     */
    isValid?: (value: Value) => boolean;

    /**
     * Whether the filter is disabled: the user cannot change it or clear it, and it keeps its value
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Whether the filter is shown from the start. When false, it shows only while it has a value
     * @default false
     */
    isDisplayedByDefault?: boolean;
};

/**
 * One filter. `Values` gives the type of the value of each filter, by its key, such as `{status: string[]; path: string}`
 */
export type FiltersItem<Values extends object> = {
    [Key in keyof Values & string]: FiltersItemOf<Key, Exclude<Values[Key], undefined>>
}[keyof Values & string];

type FiltersValuesProps<Values extends object>
    = | {
        /** Applied value of each filter, by its key. A filter with no value has no key (controlled) */
        values: Partial<Values>;
        /**
         * Called with the values of every filter when the user applies or clears a filter
         * @param values - The applied value of each filter, by its key. A filter with no value has no key.
         */
        onValuesChange: (values: Partial<Values>) => void;
        defaultValues?: never;
    }
    | {
        values?: never;
        /**
         * Called with the values of every filter when the user applies or clears a filter
         * @param values - The applied value of each filter, by its key. A filter with no value has no key.
         */
        onValuesChange?: (values: Partial<Values>) => void;
        /**
         * Values applied at first, by the key of their filter (uncontrolled)
         * @default {}
         */
        defaultValues?: Partial<Values>;
    };

export type FiltersProps<Values extends object> = Omit<React.ComponentPropsWithoutRef<'div'>, 'children' | 'className' | 'defaultValue' | 'onChange'> & {
    /**
     * Filters, in the order of their chips
     */
    filters: ReadonlyArray<FiltersItem<Values>>;

    /**
     * Whether every filter is disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * aria-label of the toolbar that holds the chips
         * @default 'Filters'
         */
        toolbarLabel?: string;
        /**
         * Text of a chip with a value. `{{name}}` is replaced by the label of the filter, `{{value}}` by its value
         * @default '{{name}}: {{value}}'
         */
        filledFilter?: string;
        /**
         * aria-label of the clear button of a chip. `{{name}}` is replaced by the label of the filter
         * @default 'Clear the {{name}} filter'
         */
        clearFilterButton?: string;
        /**
         * Label of the button that applies the value of a filter
         * @default 'Apply'
         */
        applyButton?: string;
        /**
         * Label of the button that closes the popup of a filter without applying its value
         * @default 'Cancel'
         */
        cancelButton?: string;
    };

    /**
     * Additional classname
     */
    className?: string;
} & FiltersValuesProps<Values>;

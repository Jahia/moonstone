import type React from 'react';

/**
 * What the `selector` of a filter receives. The draft is the value that the user edits, before Apply
 */
export type FiltersSelectorContext<Value> = {
    /**
     * Value being edited: the applied value when the popup opens, or undefined when the filter has none
     */
    draft: Value | undefined;

    /**
     * Changes the draft. The applied value stays the same until Apply
     * @param draft - The new draft, or undefined to empty it.
     */
    setDraft: (draft: Value | undefined) => void;

    /**
     * Applies the draft and closes the popup, as the Apply button does.
     * It also applies the value it is given after `close`, such as the one picked in a dialog
     * @param value - The value to apply in place of the draft. Without it, the draft is applied, and nothing changes after `close`.
     */
    apply: (value?: Value) => void;

    /**
     * Drops the draft and closes the popup, as the Cancel button does. Call it before you open a dialog,
     * and render that dialog outside `selector`, which is removed with the popup
     */
    close: () => void;
};

type FiltersItemOf<Key extends string, Value> = {
    /**
     * Unique key of the filter, which is also the key of its value in `values`
     */
    key: Key;

    /**
     * Name of the filter, on its chip, as the title of its popup and in the Add filter menu
     */
    label: string;

    /**
     * Texts of the value on the chip, such as `['published', 'modified']`. An empty list means that the filter has no value:
     * while a text loads, return the raw value
     * @param value - The applied value of the filter.
     */
    getValueLabels: (value: Value) => ReadonlyArray<string>;

    /**
     * Controls that edit the draft, such as an Input or a CheckboxGroup, shown in the popup above Cancel and Apply
     * @param context - The draft of the filter, and the functions that change it, apply it or drop it.
     */
    selector: (context: FiltersSelectorContext<Value>) => React.ReactNode;

    /**
     * Whether the chip always shows. When false, the user adds it with Add filter
     * @default false
     */
    isDisplayedByDefault?: boolean;

    /**
     * Key of the group that lists the filter in the Add filter menu. A filter with no group comes last, with no title
     */
    group?: string;

    /**
     * Icon of the filter in the Add filter menu
     */
    iconStart?: React.ReactElement;
};

/**
 * One filter. `Values` gives the type of the value of each filter, by its key, such as `{status: string[]; path: string}`
 */
export type FiltersItem<Values extends object> = {
    [Key in keyof Values & string]: FiltersItemOf<Key, Exclude<Values[Key], undefined>>
}[keyof Values & string];

/**
 * A group of filters in the Add filter menu, such as the fields of one content type
 */
export type FiltersGroup = {
    /**
     * Unique key of the group, which a filter gives in its `group`
     */
    key: string;

    /**
     * Title of the group
     */
    label: string;
};

type FiltersValuesProps<Values extends object>
    = | {
        /** Applied value of each filter, by its key. A filter with no value has no key (controlled) */
        values: Partial<Values>;
        /**
         * Called with the values of every filter when the user applies or clears a filter, or clears all of them
         * @param values - The applied value of each filter, by its key. A filter with no value has no key.
         */
        onValuesChange: (values: Partial<Values>) => void;
        defaultValues?: never;
    }
    | {
        values?: never;
        /**
         * Called with the values of every filter when the user applies or clears a filter, or clears all of them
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
     * Groups of the Add filter menu, in display order
     */
    groups?: ReadonlyArray<FiltersGroup>;

    /**
     * Whether every chip, Add filter and Clear all are disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * aria-label of the toolbar that holds the chips, Add filter and Clear all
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
        clearFilterLabel?: string;
        /**
         * Label of the button that applies the draft of a filter
         * @default 'Apply'
         */
        apply?: string;
        /**
         * Label of the button that drops the draft of a filter
         * @default 'Cancel'
         */
        cancel?: string;
        /**
         * Label of the button that adds a filter
         * @default 'Add filter'
         */
        addFilter?: string;
        /**
         * aria-label of the search field of the Add filter menu
         * @default 'Search'
         */
        searchLabel?: string;
        /**
         * Text shown when the search of the Add filter menu matches no filter
         * @default 'No results found.'
         */
        searchEmptyText?: string;
        /**
         * Label of the button that clears every filter
         * @default 'Clear all'
         */
        clearAll?: string;
        /**
         * Text read by screen readers once Clear all has cleared the filters
         * @default 'Filters cleared'
         */
        filtersCleared?: string;
    };

    /**
     * Additional classname
     */
    className?: string;
} & FiltersValuesProps<Values>;

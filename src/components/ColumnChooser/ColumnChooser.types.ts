/**
 * A column that the user shows or hides
 */
export type ColumnChooserColumn = {
    /**
     * Unique key of the column, such as the key of a DataTable column
     */
    key: string;

    /**
     * Name of the column in the list
     */
    label: string;

    /**
     * Whether the column always stays visible, even when `value` leaves it out: its checkbox is disabled
     * @default false
     */
    isLocked?: boolean;
};

/**
 * A button at the foot of the popup, such as one that shows the default columns again
 */
export type ColumnChooserAction = {
    /**
     * Unique key of the action
     */
    key: string;

    /**
     * Label of the button
     */
    label: string;

    /**
     * Called when the user clicks the button. The popup stays open, so that the user sees the columns change
     * @param event - The click on the button.
     */
    onClick: (event: React.MouseEvent) => void;

    /**
     * Icon before the label
     */
    icon?: React.ReactElement;

    /**
     * Whether the button is disabled
     * @default false
     */
    isDisabled?: boolean;
};

export type ColumnChooserProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'onChange' | 'value' | 'defaultValue' | 'color'> & {
    /**
     * Every column the user can show or hide, in display order
     */
    columns: ReadonlyArray<ColumnChooserColumn>;

    /**
     * Keys of the visible columns, in display order: give the table its columns in this order
     */
    value: ReadonlyArray<string>;

    /**
     * Called when the user shows or hides a column
     * @param value - The keys of the visible columns, in display order: a column shown again goes after the closest column before it in `columns` that is visible.
     */
    onChange: (value: string[]) => void;

    /**
     * Buttons at the foot of the popup, such as one that shows the default columns again
     */
    actions?: ReadonlyArray<ColumnChooserAction>;

    /**
     * Whether the button is disabled
     * @default false
     */
    isDisabled?: boolean;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: {
        /**
         * aria-label and tooltip of the button, and title of its popup
         * @default 'Choose the columns'
         */
        buttonLabel?: string;
        /**
         * aria-label of the search field
         * @default 'Search columns'
         */
        searchLabel?: string;
        /**
         * Title of the visible columns
         * @default 'Visible columns'
         */
        visibleColumns?: string;
        /**
         * Title of the hidden columns
         * @default 'Hidden columns'
         */
        hiddenColumns?: string;
        /**
         * Text shown when the search matches no column
         * @default 'No column matches the search'
         */
        noMatch?: string;
    };

    /**
     * Additional class name
     */
    className?: string;
};

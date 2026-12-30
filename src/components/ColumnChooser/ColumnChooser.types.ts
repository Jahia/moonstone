import type React from 'react';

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
};

type VisibleColumnsProps
    = | {
        /** Keys of the visible columns, in display order (controlled) */
        visibleColumns: ReadonlyArray<string>;
        /**
         * Called when the user shows or hides a column
         * @param visibleColumns - The keys of the visible columns, in display order.
         */
        onVisibleColumnsChange: (visibleColumns: string[]) => void;
        defaultVisibleColumns?: never;
    }
    | {
        visibleColumns?: never;
        /**
         * Called when the user shows or hides a column
         * @param visibleColumns - The keys of the visible columns, in display order.
         */
        onVisibleColumnsChange?: (visibleColumns: string[]) => void;
        /**
         * Keys of the columns visible at first, in display order (uncontrolled)
         * @default the keys of every column
         */
        defaultVisibleColumns?: ReadonlyArray<string>;
    };

export type ColumnChooserProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'disabled'> & {
    /**
     * Every column, in their default order
     */
    columns: ReadonlyArray<ColumnChooserColumn>;

    /**
     * Whether the button that opens the popup is disabled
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
        openButton?: string;
        /**
         * Title of the visible columns
         * @default 'Visible columns'
         */
        visibleGroupLabel?: string;
        /**
         * Title of the hidden columns
         * @default 'Hidden columns'
         */
        hiddenGroupLabel?: string;
    };

    /**
     * Additional classname
     */
    className?: string;
} & VisibleColumnsProps;

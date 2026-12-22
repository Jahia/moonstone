import type React from 'react';

/**
 * A column that the user shows, hides or moves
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
     * Whether the column is always visible and first: the user cannot hide it or move it
     * @default false
     */
    isLocked?: boolean;

    /**
     * Key of the group that lists the column while it is hidden. A column with no group goes to the available columns
     */
    group?: string;
};

/**
 * A group of hidden columns, such as the fields of one content type
 */
export type ColumnChooserGroup = {
    /**
     * Unique key of the group, which a column gives in its `group`
     */
    key: string;

    /**
     * Title of the group
     */
    label: string;
};

type VisibleColumnsProps
    = | {
        /** Keys of the visible columns, locked ones included, in display order (controlled) */
        visibleColumns: ReadonlyArray<string>;
        /**
         * Called when the user shows, hides, moves or resets the columns
         * @param visibleColumns - The keys of the visible columns, locked ones included, in display order.
         */
        onVisibleColumnsChange: (visibleColumns: string[]) => void;
    }
    | {
        visibleColumns?: never;
        /**
         * Called when the user shows, hides, moves or resets the columns
         * @param visibleColumns - The keys of the visible columns, locked ones included, in display order.
         */
        onVisibleColumnsChange?: (visibleColumns: string[]) => void;
    };

export type ColumnChooserProps = Omit<React.ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'disabled'> & {
    /**
     * Every column, locked ones included, in their default order
     */
    columns: ReadonlyArray<ColumnChooserColumn>;

    /**
     * Keys of the columns that Reset shows again, in display order. They are also the columns visible at first when uncontrolled
     * @default the keys of every column
     */
    defaultVisibleColumns?: ReadonlyArray<string>;

    /**
     * Groups of the hidden columns, in display order
     */
    groups?: ReadonlyArray<ColumnChooserGroup>;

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
        buttonLabel?: string;
        /**
         * aria-label of the search field
         * @default 'Search columns'
         */
        searchLabel?: string;
        /**
         * Text shown when the search matches no column
         * @default 'No column matches the search'
         */
        searchEmptyText?: string;
        /**
         * Title of the visible columns
         * @default 'Visible columns'
         */
        visibleColumns?: string;
        /**
         * Title of the hidden columns that have no group
         * @default 'Available columns'
         */
        availableColumns?: string;
        /**
         * aria-label of the button that moves a column up. `{{name}}` is replaced by the label of the column
         * @default 'Move {{name}} up'
         */
        moveUpLabel?: string;
        /**
         * aria-label of the button that moves a column down. `{{name}}` is replaced by the label of the column
         * @default 'Move {{name}} down'
         */
        moveDownLabel?: string;
        /**
         * Text read by screen readers after a column moves. `{{name}}` is replaced by the label of the column, `{{position}}` by its new position
         * @default '{{name}} moved to position {{position}}'
         */
        columnMoved?: string;
        /**
         * Label of the button that shows the default columns again
         * @default 'Reset'
         */
        reset?: string;
    };

    /**
     * Additional classname
     */
    className?: string;
} & VisibleColumnsProps;

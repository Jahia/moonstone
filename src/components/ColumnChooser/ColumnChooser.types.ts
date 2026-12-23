import type React from 'react';

/**
 * A column that the user shows, hides or moves. `GroupKey` gives the keys of the groups, such as `'article' | 'news'`
 */
export type ColumnChooserColumn<GroupKey extends string = never> = {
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
     * Key of the group that lists the column while it is hidden, one of the keys of `groups`.
     * A column with no group goes to the available columns
     */
    group?: GroupKey;
};

/**
 * A group of hidden columns, such as the fields of one content type
 */
export type ColumnChooserGroup<GroupKey extends string = string> = {
    /**
     * Unique key of the group, which a column gives in its `group`
     */
    key: GroupKey;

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
        defaultVisibleColumns?: never;
    }
    | {
        visibleColumns?: never;
        /**
         * Called when the user shows, hides, moves or resets the columns
         * @param visibleColumns - The keys of the visible columns, locked ones included, in display order.
         */
        onVisibleColumnsChange?: (visibleColumns: string[]) => void;
        /**
         * Keys of the columns visible at first, in display order (uncontrolled)
         * @default the keys of every column
         */
        defaultVisibleColumns?: ReadonlyArray<string>;
    };

export type ColumnChooserProps<GroupKey extends string = never> = Omit<React.ComponentPropsWithoutRef<'button'>, 'children' | 'className' | 'disabled'> & {
    /**
     * Every column, locked ones included, in their default order
     */
    columns: ReadonlyArray<ColumnChooserColumn<NoInfer<GroupKey>>>;

    /**
     * Keys of the columns that the Reset button shows again, in display order. Without it, there is no Reset button
     */
    resetColumns?: ReadonlyArray<string>;

    /**
     * Groups of the hidden columns, in display order
     */
    groups?: ReadonlyArray<ColumnChooserGroup<GroupKey>>;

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
        visibleGroupLabel?: string;
        /**
         * Title of the hidden columns that have no group
         * @default 'Available columns'
         */
        availableGroupLabel?: string;
        /**
         * aria-label of the button that moves a column up. `{{name}}` is replaced by the label of the column
         * @default 'Move {{name}} up'
         */
        moveUpButton?: string;
        /**
         * aria-label of the button that moves a column down. `{{name}}` is replaced by the label of the column
         * @default 'Move {{name}} down'
         */
        moveDownButton?: string;
        /**
         * Text read by screen readers after a column moves. `{{name}}` is replaced by the label of the column, `{{position}}` by its new position
         * @default '{{name}} moved to position {{position}}'
         */
        columnMoved?: string;
        /**
         * Label of the button that shows the default columns again
         * @default 'Reset'
         */
        resetButton?: string;
    };

    /**
     * Additional classname
     */
    className?: string;
} & VisibleColumnsProps;

import React from 'react';

export const treeViewSizes = ['small', 'default'] as const;

export type TreeViewData = {
    id: string;
    label: string;
    value?: string;
    iconStart?: React.ReactElement;
    iconEnd?: React.ReactElement;
    hasChildren?: boolean;
    isClosable?: boolean;
    children?: TreeViewData[];
    isLoading?: boolean;
    isReadonly?: boolean;
    isDisabled?: boolean;
    className?: string;
    typographyOptions?: object;
    treeItemProps?: TreeItemProps;
};

type TreeItemProps = {
    style?: object;
    className?: string;
};

// The accessible name that the Accessibility section of TreeView.md asks for
type BasicTreeViewProps = Pick<React.AriaAttributes, 'aria-label' | 'aria-labelledby'> & {
    /**
     * Data to generate the tree
     */
    data: TreeViewData[];
    /**
     * Selected items' ids
     * @default []
     */
    selectedItems?: string[];
    /**
     * IDs of the highlighted items
     * @default []
     */
    highlightedItems?: string[];
    /**
     * Show checkbox for selected items
     * @default false
     */
    showCheckbox?: boolean;
    /**
     * Trigger by clicking on node.
     * In the parameters, access to the current node, event, and a method to toggle the node open/close is given.
     */
    onClickItem?: (node: TreeViewData, e?: React.MouseEvent, toggleNode?: (e: React.MouseEvent) => void) => void;
    /**
     * Trigger by double clicking on node
     */
    onDoubleClickItem?: (node: TreeViewData, e?: React.MouseEvent) => void;
    /**
     * Trigger by right clicking on node
     */
    onContextMenuItem?: (node: TreeViewData, e?: React.MouseEvent) => void;
    /**
     * Whether the component should use reversed colors, it useful with dark background
     * @default false
     */
    isReversed?: boolean;
    /**
     * Component used for the list (ul)
     * @default 'ul'
     */
    component?: string;
    /**
     * Component used for every item (li)
     * @default 'li'
     */
    itemComponent?: string;
    /**
     * TreeView row sizes
     * @default 'default'
     */
    size?: typeof treeViewSizes[number];
    /**
     * When using virtualization row may require padding if they become detached from its parent
     * @default false
     */
    isPadVirtualizedRow?: boolean;
    /**
     * Additional classname
     */
    className?: string;
};

type ControlledProps = {
    /**
     * Opened items ids. If set, component is controlled
     */
    openedItems: string[];
    /**
     * Called when the user opens a node.
     */
    onOpenItem: (node: TreeViewData, e?: React.MouseEvent) => void;
    /**
     * Called when the user closes a node.
     */
    onCloseItem: (node: TreeViewData, e?: React.MouseEvent) => void;
};

type UncontrolledProps = {
    /**
     * Opened items ids by default, when uncontrolled
     * @default []
     */
    defaultOpenedItems?: string[];
    /**
     * Called when the user opens a node.
     */
    onOpenItem?: (node: TreeViewData, e?: React.MouseEvent) => void;
    /**
     * Called when the user closes a node.
     */
    onCloseItem?: (node: TreeViewData, e?: React.MouseEvent) => void;
};

export type TreeViewProps = BasicTreeViewProps & Partial<ControlledProps> & Partial<UncontrolledProps>;
export type ControlledTreeViewProps = BasicTreeViewProps & ControlledProps;
export type UncontrolledTreeViewProps = BasicTreeViewProps & UncontrolledProps;

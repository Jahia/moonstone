import { useState } from 'react';
import { fn } from 'storybook/test';

import { TreeView } from './index';
import markdownNotes from './TreeView.md?raw';
import { treeViewSizes } from './TreeView.types';
import { treeDataFlat, treeDataRootClosable, treeViewData } from '~/data';

import type { TreeViewData } from './TreeView.types';
import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/TreeView',
    component: TreeView,
    tags: ['interactive', 'expandable', 'test-dark-theme'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A hierarchy the user browses and selects from.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof TreeView>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Pages', 'data': treeViewData },
} satisfies Story;

export const Overview = {
    args: { 'aria-label': 'Pages', 'data': treeViewData },
    render: args => (
        <section className="storyGrid">
            <TreeView {...args} data-state="default"/>
            <TreeView {...args} data-state="hover"/>
            <TreeView {...args} data-state="active"/>
            <TreeView {...args} data-state="focus-visible"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] > [role="treeitem"]:first-child > div',
            active: '[data-state="active"] > [role="treeitem"]:first-child > div',
            focusVisible: '[data-state="focus-visible"] > [role="treeitem"]:first-child',
        },
    },
} satisfies Story;

export const Sizes = {
    args: { 'aria-label': 'Pages', 'data': treeViewData },
    render: args => (
        <section className="storyGrid">
            {treeViewSizes.map(size => <TreeView key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Reversed = {
    args: { 'aria-label': 'Pages', 'data': treeViewData, 'isReversed': true },
    render: args => (
        <section className="storyGrid">
            <TreeView {...args} data-state="default"/>
            <TreeView {...args} data-state="hover"/>
            <TreeView {...args} data-state="active"/>
            <TreeView {...args} data-state="focus-visible"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] > [role="treeitem"]:first-child > div',
            active: '[data-state="active"] > [role="treeitem"]:first-child > div',
            focusVisible: '[data-state="focus-visible"] > [role="treeitem"]:first-child',
        },
    },
} satisfies Story;

export const Expanded = {
    args: { 'aria-label': 'Pages', 'data': treeViewData, 'defaultOpenedItems': ['A'] },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Pages', 'data': treeViewData },
    render: (args) => {
        const [openedItems, setOpenedItems] = useState<string[]>([]);

        const handleOpen = (node: TreeViewData) => {
            setOpenedItems([node.id, ...openedItems]);
        };

        const handleClose = (node: TreeViewData) => {
            setOpenedItems(openedItems.filter(item => item !== node.id));
        };

        return (
            <TreeView
                {...args}
                openedItems={openedItems}
                onCloseItem={handleClose}
                onOpenItem={handleOpen}
            />
        );
    },
} satisfies Story;

export const ClosableRoot = {
    args: { 'aria-label': 'Pages', 'data': treeDataRootClosable },
} satisfies Story;

export const Flat = {
    args: { 'aria-label': 'Pages', 'data': treeDataFlat },
} satisfies Story;

export const Selection = {
    args: { 'aria-label': 'Pages', 'data': treeViewData, 'selectedItems': ['ROOT'], 'onClickItem': fn() },
} satisfies Story;

export const Highlight = {
    args: { 'aria-label': 'Pages', 'data': treeViewData, 'highlightedItems': ['A'] },
} satisfies Story;

export const ControlledWithLoading = {
    args: { 'aria-label': 'Pages', 'data': treeViewData },
    render: (args) => {
        const [openedItems, setOpenedItems] = useState<string[]>([]);
        const [treeDataState, setTreeDataState] = useState<TreeViewData[]>(treeViewData);

        const loadChildren = (node: TreeViewData) => {
            setTreeDataState(data =>
                data.map((n) => {
                    if (n.id === node.id) {
                        return {
                            ...n,
                            isLoading: false,
                            children: [
                                { id: n.id + '1', label: n.label + '-1' },
                                { id: n.id + '2', label: n.label + '-2' },
                            ],
                        };
                    }

                    return n;
                }),
            );
        };

        const handleOpen = (node: TreeViewData) => {
            setOpenedItems([node.id, ...openedItems]);
            setTreeDataState(data =>
                data.map((n) => {
                    if (n.id === node.id && !n.isLoading && !n.children) {
                        setTimeout(() => loadChildren(node), 1000);
                        return { ...n, isLoading: true };
                    }

                    return n;
                }),
            );
        };

        const handleClose = (node: TreeViewData) => {
            setOpenedItems(openedItems.filter(item => item !== node.id));
        };

        return (
            <div>
                <span>
                    Opened items =
                    {' '}
                    {openedItems.map(n => (
                        <button key={n} type="button" onClick={() => handleClose({ id: n, label: n })}>
                            {n}
                        </button>
                    ))}
                </span>
                <TreeView
                    {...args}
                    data={treeDataState}
                    openedItems={openedItems}
                    onCloseItem={handleClose}
                    onOpenItem={handleOpen}
                />
            </div>
        );
    },
} satisfies Story;

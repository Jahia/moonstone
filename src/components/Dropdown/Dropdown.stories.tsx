import { fn, screen, userEvent, within } from 'storybook/test';

import markdownNotes from './Dropdown.md?raw';
import { dropdownSizes } from './Dropdown.types';
import { Dropdown } from './index';
import {
    dropdownData,
    dropdownDataGrouped,
    dropdownDataGroupedImages,
    dropdownDataGroupedPill,
    dropdownDataImages,
    dropdownDataPill,
    dropdownDataTree,
    dropdownDataTreePill,
} from '~/data';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Dropdown',
    component: Dropdown,
    tags: ['interactive', 'combobox'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'A select that also handles multiple and nested values.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        icon: <Love/>,
    },
} satisfies Meta<typeof Dropdown>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'data': dropdownData,
        'value': '',
        'placeholder': 'Select a value',
        'aria-label': 'Status',
        'onChange': fn(),
    },
} satisfies Story;

export const OverviewGhost = {
    args: {
        'data': dropdownData,
        'value': '',
        'placeholder': 'Select a value',
        'aria-label': 'Status',
        'onChange': fn(),
        'icon': <Love/>,
    },
    render: args => (
        <section className="storyGrid">
            <Dropdown {...args} data-state="default"/>
            <Dropdown {...args} data-state="hover"/>
            <Dropdown {...args} data-state="active"/>
            <Dropdown {...args} data-state="focus-visible"/>
            <Dropdown {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewOutlined = {
    args: {
        'data': dropdownData,
        'value': '',
        'placeholder': 'Select a value',
        'aria-label': 'Status',
        'onChange': fn(),
        'icon': <Love/>,
        'variant': 'outlined',
    },
    render: args => (
        <section className="storyGrid">
            <Dropdown {...args} data-state="default"/>
            <Dropdown {...args} data-state="hover"/>
            <Dropdown {...args} data-state="active"/>
            <Dropdown {...args} data-state="focus-visible"/>
            <Dropdown {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: {
        'data': dropdownData,
        'value': '',
        'placeholder': 'Select a value',
        'aria-label': 'Status',
        'onChange': fn(),
        'icon': <Love/>,
    },
    render: args => (
        <section className="storyGrid">
            {dropdownSizes.map(size => <Dropdown key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const FlatDataImages = {
    args: {
        'data': dropdownDataImages,
        'value': '',
        'imageSize': 'small',
        'placeholder': 'Select an image',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select an image' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const FlatDataPill = {
    args: {
        'data': dropdownDataTreePill,
        'value': 'fr',
        'placeholder': 'Select a language',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status French' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const FlatDataMultiple = {
    args: {
        'data': dropdownData,
        'values': [] as string[],
        'placeholder': 'Select something',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select something' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const FlatDataMultiplePill = {
    args: {
        'data': dropdownDataPill,
        'values': [] as string[],
        'placeholder': 'Select languages',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select languages' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const GroupedData = {
    args: {
        'data': dropdownDataGrouped,
        'value': '',
        'placeholder': 'Select something',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select something' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const GroupedDataImages = {
    args: {
        'data': dropdownDataGroupedImages,
        'value': '',
        'placeholder': 'Select an image',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select an image' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const GroupedDataPill = {
    args: {
        'data': dropdownDataGroupedPill,
        'value': '',
        'placeholder': 'Select a language',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select a language' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const GroupedDataMultiple = {
    args: {
        'data': dropdownDataGrouped,
        'values': [] as string[],
        'placeholder': 'Select something',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select something' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const GroupedDataMultiplePill = {
    args: {
        'data': dropdownDataGroupedPill,
        'values': [] as string[],
        'placeholder': 'Select languages',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select languages' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const TreeData = {
    args: {
        'treeData': dropdownDataTree,
        'value': '',
        'placeholder': 'Select something',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select something' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const TreeDataPill = {
    args: {
        'treeData': dropdownDataTreePill,
        'value': '',
        'placeholder': 'Select a language',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select a language' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const TreeDataMultiple = {
    args: {
        'treeData': dropdownDataTree,
        'values': [] as string[],
        'placeholder': 'Select something',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select something' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const TreeDataMultiplePill = {
    args: {
        'treeData': dropdownDataTreePill,
        'values': [] as string[],
        'placeholder': 'Select a language',
        'aria-label': 'Status',
        'onChange': fn(),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('listbox', { name: 'Status Select a language' }));
        await screen.findByRole('list');
    },
} satisfies Story;

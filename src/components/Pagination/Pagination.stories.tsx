import { fn } from 'storybook/test';

import { Pagination } from './index';
import markdownNotes from './Pagination.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Pagination',
    component: Pagination,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Moves through the pages of a long list.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        // The component throws below 1, or for a value missing from itemsPerPageOptions
        currentPage: { control: { type: 'number', min: 1 } },
        itemsPerPage: { control: 'select', options: [25, 50, 100] },
    },
    args: {
        currentPage: 1,
        totalOfItems: 120,
    },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        currentPage: 1,
        totalOfItems: 120,
        onPageChange: fn(),
        onItemsPerPageChange: fn(),
    },
} satisfies Story;

export const Overview = {
    args: {
        currentPage: 1,
        totalOfItems: 120,
        onPageChange: fn(),
        onItemsPerPageChange: fn(),
    },
    render: args => (
        <section className="storyGrid">
            <Pagination {...args} data-state="default"/>
            <Pagination {...args} data-state="hover"/>
            <Pagination {...args} data-state="active"/>
            <Pagination {...args} data-state="focus-visible"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] [aria-label="Next page"]',
            active: '[data-state="active"] [aria-label="Next page"]',
            focusVisible: '[data-state="focus-visible"] [aria-label="Next page"]',
        },
    },
} satisfies Story;

import { useState } from 'react';

import { Pagination } from './index';
import markdownNotes from './Pagination.md?raw';

import type { PaginationProps } from './Pagination.types';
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
    args: {
        totalOfItems: 120,
    },
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        totalOfItems: 120,
    },
} satisfies Story;

export const Overview = {
    args: {
        totalOfItems: 120,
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

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        totalOfItems: 120,
    },
    render: (args: Omit<PaginationProps, 'defaultCurrentPage' | 'defaultItemsPerPage'>) => {
        const [currentPage, setCurrentPage] = useState(1);
        const [itemsPerPage, setItemsPerPage] = useState(25);
        return (
            <Pagination
                {...args}
                currentPage={currentPage}
                itemsPerPage={itemsPerPage}
                onItemsPerPageChange={(value) => {
                    setItemsPerPage(value);
                    setCurrentPage(1);
                }}
                onPageChange={setCurrentPage}
            />
        );
    },
} satisfies Story;

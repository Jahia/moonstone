import { useState } from 'react';
import { fn } from 'storybook/test';

import { ListSelector } from './index';
import markdownNotes from './ListSelector.md?raw';
import { listSelectorData } from '~/data/listSelectorData';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

export default {
    title: 'Components/ListSelector',
    component: ListSelector,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        componentSubtitle: 'Lets the user pick many values between two lists.',
        docs: { description: { component: markdownNotes } },
        actions: { argTypesRegex: '^on.*' },
    },
    argTypes: {
        children: {
            table: {
                disable: true,
            },
        },
    },
} as Meta<typeof ListSelector>;

export const Basic = {
    args: {
        options: listSelectorData,
        values: ['1', '3', '5'],
        onChange: fn(),
    },
};

export const ReadOnly = {
    args: {
        isReadOnly: true,
        options: listSelectorData,
        values: ['1', '3', '5'],
        onChange: fn(),
    },
};

export const Controlled: StoryObj<typeof ListSelector> = {
    render: (args) => {
        const [arrayValue, setArrayValue] = useState([]);

        const options = listSelectorData;

        return (
            <ListSelector
                {...args}
                options={options}
                values={arrayValue}
                onChange={setArrayValue}
            />
        );
    },
};

export const States: StoryObj<typeof ListSelector> = {
    args: {
        options: [
            { value: '1', label: 'Default' },
            { value: '2', label: 'Hover' },
            { value: '3', label: 'Focus' },
            { value: '4', label: 'Right list' },
        ],
        values: ['4'],
        onChange: fn(),
    },

    parameters: {
        // An option takes no id, so each selector targets an item of the left list by its position.
        pseudo: {
            hover: '[data-list="left"] li:nth-child(2)',
            focusVisible: '[data-list="left"] li:nth-child(3)',
        },
    },
};

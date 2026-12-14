import { useState } from 'react';
import { fn } from 'storybook/test';

import { SearchContextInput } from './index';
import markdownNotes from './SearchContextInput.md?raw';
import { Dropdown } from '~/components';
import { dropdownData, searchContextInputData } from '~/data';
import { Person } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/SearchContextInput',
    component: SearchContextInput,
    tags: ['interactive'],
    decorators: [
        StoryCmp => (
            <div style={{ width: '50vw' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A search box where the user also picks the scope.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        placeholder: 'Placeholder text',
        defaultValue: 'Default value',
    },
    argTypes: {
        onChange: { action: 'onChange' },
        onClick: { action: 'onClick' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} satisfies Meta<typeof SearchContextInput>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'aria-label': 'Search',
        'searchContext': (
            <Dropdown
                aria-label="Search scope"
                data={searchContextInputData}
                placeholder="Select a scope"
                value=""
                onChange={fn()}
            />
        ),
    },
} satisfies Story;

export const Overview = {
    args: {
        'aria-label': 'Search',
        'searchContext': (
            <Dropdown
                aria-label="Search scope"
                data={searchContextInputData}
                placeholder="Select a scope"
                value=""
                onChange={fn()}
            />
        ),
    },
    render: args => (
        <section className="storyGrid">
            <SearchContextInput {...args} data-state="default"/>
            <SearchContextInput {...args} data-state="hover"/>
            <SearchContextInput {...args} data-state="active"/>
            <SearchContextInput {...args} data-state="focus-visible"/>
            <SearchContextInput {...args} isDisabled data-state="disabled"/>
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

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'aria-label': 'Search',
        'searchContext': (
            <Dropdown
                aria-label="Search scope"
                data={searchContextInputData}
                placeholder="Select a scope"
                value=""
                onChange={fn()}
            />
        ),
    },
    render: ({ defaultValue: _defaultValue, ...args }) => {
        const [value, setValue] = useState('Default value');

        return <SearchContextInput {...args} value={value} onChange={e => setValue(e.target.value)}/>;
    },
} satisfies Story;

export const SearchContext = {
    // .storyWrapper has a min-width of 600 px
    parameters: { visual: { width: 700 } },
    args: {
        'aria-label': 'Search',
        'searchContext': (
            <Dropdown
                aria-label="Search scope"
                data={dropdownData}
                icon={<Person/>}
                value="globalUser"
                onChange={fn()}
            />
        ),
    },
    render: args => (
        <section className="storyWrapper">
            <SearchContextInput
                placeholder="Search and press Enter"
                {...args}
            />
        </section>
    ),
} satisfies Story;

import { useState } from 'react';

import { baseInputSizes } from '../BaseInput/BaseInput.types';
import { SearchInput } from './index';
import markdownNotes from './SearchInput.md?raw';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/SearchInput',
    component: SearchInput,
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
        componentSubtitle: 'A text field for search queries.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        placeholder: 'Search and press Enter',
    },
    argTypes: {
        onChange: { action: 'onChange' },
        onClick: { action: 'onClick' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} satisfies Meta<typeof SearchInput>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Search content' },
} satisfies Story;

export const OverviewOutlined = {
    args: { 'aria-label': 'Search content', 'icon': <Love/>, 'variant': 'outlined' },
    render: args => (
        <section className="storyGrid">
            <SearchInput {...args} data-state="default"/>
            <SearchInput {...args} data-state="hover"/>
            <SearchInput {...args} data-state="active"/>
            <SearchInput {...args} data-state="focus-visible"/>
            <SearchInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="SearchInput"]:has([data-state="hover"])',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewGhost = {
    args: { 'aria-label': 'Search content', 'icon': <Love/>, 'variant': 'ghost' },
    render: args => (
        <section className="storyGrid">
            <SearchInput {...args} data-state="default"/>
            <SearchInput {...args} data-state="hover"/>
            <SearchInput {...args} data-state="active"/>
            <SearchInput {...args} data-state="focus-visible"/>
            <SearchInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="SearchInput"]:has([data-state="hover"])',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: { 'aria-label': 'Search content', 'icon': <Love/> },
    render: args => (
        <section className="storyGrid">
            {baseInputSizes.map(size => <SearchInput key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Search content' },
    render: (args) => {
        const [value, setValue] = useState('');
        return <SearchInput {...args} value={value} onChange={e => setValue(e.target.value)}/>;
    },
} satisfies Story;

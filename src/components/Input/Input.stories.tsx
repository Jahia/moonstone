import { useState } from 'react';

import { baseInputSizes } from './BaseInput/BaseInput.types';
import { Input } from './index';
import markdownNotes from './Input.md?raw';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Input',
    component: Input,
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
        componentSubtitle: 'Short, single-line free text.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        placeholder: 'Placeholder text',
    },
    argTypes: {
        onChange: { action: 'onChange' },
        onClick: { action: 'onClick' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} satisfies Meta<typeof Input>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Page title' },
} satisfies Story;

export const Overview = {
    args: { 'aria-label': 'Page title', 'icon': <Love/> },
    render: args => (
        <section className="storyGrid">
            <Input {...args} data-state="default"/>
            <Input {...args} data-state="hover"/>
            <Input {...args} data-state="active"/>
            <Input {...args} data-state="focus-visible"/>
            <Input {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="Input"]:has([data-state="hover"])',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: { 'aria-label': 'Page title', 'icon': <Love/> },
    render: args => (
        <section className="storyGrid">
            {baseInputSizes.map(size => <Input key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Page title' },
    render: (args) => {
        const [value, setValue] = useState('');
        return <Input {...args} value={value} onChange={e => setValue(e.target.value)}/>;
    },
} satisfies Story;

export const InputWithDefaultValue = {
    args: {
        'aria-label': 'Page title',
        'defaultValue': 'Default value',
    },
} satisfies Story;

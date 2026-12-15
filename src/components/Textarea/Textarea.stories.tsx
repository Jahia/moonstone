import { useState } from 'react';

import { Textarea } from './index';
import markdownNotes from './Textarea.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Textarea',
    tags: ['new', 'interactive'],
    component: Textarea,
    decorators: [
        StoryCmp => (
            <div style={{ width: '50vw' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'Free text too long for a single line.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        placeholder: 'Placeholder text',
    },
    argTypes: {
        onChange: { action: 'onChange' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} satisfies Meta<typeof Textarea>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Description' },
} satisfies Story;

export const Overview = {
    args: { 'aria-label': 'Description' },
    render: args => (
        <section className="storyGrid">
            <Textarea {...args} data-state="default"/>
            <Textarea {...args} data-state="hover"/>
            <Textarea {...args} data-state="active"/>
            <Textarea {...args} data-state="focus-visible"/>
            <Textarea {...args} isDisabled data-state="disabled"/>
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
    args: { 'aria-label': 'Description' },
    render: (args) => {
        const [value, setValue] = useState('');
        return <Textarea {...args} value={value} onChange={event => setValue(event.target.value)}/>;
    },
} satisfies Story;

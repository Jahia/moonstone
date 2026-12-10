import React from 'react';
import { useArgs } from 'storybook/preview-api';

import { Textarea } from './index';
import markdownNotes from './Textarea.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Textarea> = {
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
};
export default meta;

type Story = StoryObj<typeof Textarea>;

export const Uncontrolled: Story = {};

export const Controlled: Story = {
    render: (args) => {
        const [, setArgs] = useArgs();

        const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            args.onChange(e);
            setArgs({ value: e.target.value });
        };

        return <Textarea value="Default value" {...args} onChange={onChange}/>;
    },
};

export const States: Story = {
    render: args => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '8px' }}>
            <Textarea {...args} data-state="default" placeholder="Default"/>
            <Textarea {...args} data-state="hover" placeholder="Hover"/>
            <Textarea {...args} data-state="focus-visible" placeholder="Focus"/>
            <Textarea {...args} isDisabled data-state="disabled" placeholder="Disabled"/>
            <Textarea {...args} isReadOnly placeholder="Read-only"/>
        </div>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
};

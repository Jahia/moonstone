import React from 'react';
import { useArgs } from 'storybook/preview-api';

import { Input } from './index';
import markdownNotes from './Input.md?raw';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

export default {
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
} as Meta<typeof Input>;

type Story = StoryObj<typeof Input>;

export const Uncontrolled: Story = {};

export const Controlled: Story = {
    render: (args) => {
        const [, setArgs] = useArgs();

        const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            args.onChange(e);
            setArgs({ value: e.target.value });
        };

        return <Input value="Default value" {...args} onChange={onChange}/>;
    },
};

export const InputWithIcon: Story = {
    args: {
        icon: <Love/>,
    },
};

export const InputWithDefaultValue: Story = {
    args: {
        defaultValue: 'Default value',
    },
};

export const States: Story = {
    render: args => (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '8px' }}>
            <Input {...args} data-state="default" placeholder="Default"/>
            <Input {...args} data-state="hover" placeholder="Hover"/>
            <Input {...args} data-state="focus-visible" placeholder="Focus"/>
            <Input {...args} isDisabled data-state="disabled" placeholder="Disabled"/>
            <Input {...args} isReadOnly placeholder="Read-only"/>
        </div>
    ),

    parameters: {
        pseudo: {
            // The data-state is on the input, and the field around it has the hover style
            hover: 'div:has(> div > [data-state="hover"])',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
};

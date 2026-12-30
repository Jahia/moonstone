import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';

import { baseInputSizes } from '../BaseInput/BaseInput.types';
import { NumberInput } from './index';
import markdownNotes from './NumberInput.md?raw';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/NumberInput',
    component: NumberInput,
    tags: ['new', 'interactive'],
    args: {
        'aria-label': 'Quantity',
    },
    decorators: [
        StoryCmp => (
            <div style={{ width: '50vw' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A number the user types or steps.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof NumberInput>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Quantity' },
} satisfies Story;

export const OverviewGhost = {
    args: { 'aria-label': 'Quantity', 'icon': <Love/>, 'variant': 'ghost' },
    render: args => (
        <section className="storyGrid">
            <NumberInput {...args} data-state="default"/>
            <NumberInput {...args} data-state="hover"/>
            <NumberInput {...args} data-state="active"/>
            <NumberInput {...args} data-state="focus-visible"/>
            <NumberInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="NumberInput"]:has([data-state="hover"])',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewOutlined = {
    args: { 'aria-label': 'Quantity', 'icon': <Love/>, 'variant': 'outlined' },
    render: args => (
        <section className="storyGrid">
            <NumberInput {...args} data-state="default"/>
            <NumberInput {...args} data-state="hover"/>
            <NumberInput {...args} data-state="active"/>
            <NumberInput {...args} data-state="focus-visible"/>
            <NumberInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="NumberInput"]:has([data-state="hover"])',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: { 'aria-label': 'Quantity', 'icon': <Love/> },
    render: args => (
        <section className="storyGrid">
            {baseInputSizes.map(size => <NumberInput key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Quantity' },
    render: (args) => {
        const [value, setValue] = useState('');
        return <NumberInput {...args} value={value} onChange={e => setValue(e.target.value)}/>;
    },
} satisfies Story;

export const ControlledNumberInput = {
    args: {
        max: 10,
        min: 1,
        value: '5',
    },
    render: (args) => {
        const [, setArgs] = useArgs();

        const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (args.onChange) {
                args.onChange(e);
            }

            setArgs({ ...args, value: e.target.value });
        };

        return (
            <NumberInput
                onChange={onChange}
                {...args}
            />
        );
    },
} satisfies Story;

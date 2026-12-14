import { useState } from 'react';

import { TimeInput } from './TimeInput';
import markdownNotes from './TimeInput.md?raw';
import { baseInputSizes } from '~/components/Input/BaseInput/BaseInput.types';

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Temporal } from 'temporal-polyfill';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/TimeInput',
    component: TimeInput,
    tags: ['beta', 'interactive'],
    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'A time of day to capture.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof TimeInput>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'aria-label': 'Start time',
    },
    name: 'Default',
} satisfies Story;

export const OverviewGhost = {
    args: {
        'aria-label': 'Start time',
        'variant': 'ghost',
    },
    render: args => (
        <section className="storyGrid">
            <TimeInput {...args} data-state="default"/>
            <TimeInput {...args} data-state="hover"/>
            <TimeInput {...args} data-state="active"/>
            <TimeInput {...args} data-state="focus-visible"/>
            <TimeInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="TimeInput"]:has([data-state="hover"]) > :first-child',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewOutlined = {
    args: {
        'aria-label': 'Start time',
    },
    render: args => (
        <section className="storyGrid">
            <TimeInput {...args} data-state="default"/>
            <TimeInput {...args} data-state="hover"/>
            <TimeInput {...args} data-state="active"/>
            <TimeInput {...args} data-state="focus-visible"/>
            <TimeInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="TimeInput"]:has([data-state="hover"]) > :first-child',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: {
        'aria-label': 'Start time',
    },
    render: args => (
        <section className="storyGrid">
            {baseInputSizes.map(size => <TimeInput key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

// Controlled: the parent owns the value. The entry commits on blur, completed to a valid
// time (type "9" then blur → 09:00).
export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'aria-label': 'Start time',
    },
    render: ({ defaultValue: _defaultValue, ...args }) => {
        const [value, setValue] = useState<Temporal.PlainTime | string | null>(null);

        return <TimeInput {...args} value={value} onChange={(_event, nextValue) => setValue(nextValue)}/>;
    },
    name: 'Controlled',
} satisfies Story;

export const TwelveHours = {
    args: {
        'aria-label': 'Start time',
        'timeFormat': '12h',
        'defaultValue': '23:56',
    },
    name: 'Twelve Hours',
} satisfies Story;

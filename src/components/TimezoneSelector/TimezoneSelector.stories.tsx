import { useState } from 'react';

import { TimezoneSelector } from './TimezoneSelector';
import markdownNotes from './TimezoneSelector.md?raw';
import { dropdownSizes } from '~/components/Dropdown/Dropdown.types';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/TimezoneSelector',
    component: TimezoneSelector,
    tags: ['beta', 'interactive'],
    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Lets the user pick a standalone IANA timezone.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof TimezoneSelector>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'aria-label': 'Timezone',
    },
    name: 'Default',
} satisfies Story;

export const OverviewGhost = {
    args: {
        'aria-label': 'Timezone',
        'variant': 'ghost',
    },
    render: args => (
        <section className="storyGrid">
            <TimezoneSelector {...args} data-state="default"/>
            <TimezoneSelector {...args} data-state="hover"/>
            <TimezoneSelector {...args} data-state="active"/>
            <TimezoneSelector {...args} data-state="focus-visible"/>
            <TimezoneSelector {...args} isDisabled data-state="disabled"/>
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

export const OverviewOutlined = {
    args: {
        'aria-label': 'Timezone',
    },
    render: args => (
        <section className="storyGrid">
            <TimezoneSelector {...args} data-state="default"/>
            <TimezoneSelector {...args} data-state="hover"/>
            <TimezoneSelector {...args} data-state="active"/>
            <TimezoneSelector {...args} data-state="focus-visible"/>
            <TimezoneSelector {...args} isDisabled data-state="disabled"/>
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

export const Sizes = {
    args: {
        'aria-label': 'Timezone',
    },
    render: args => (
        <section className="storyGrid">
            {dropdownSizes.map(size => <TimezoneSelector key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const SelectedTimezone = {
    args: {
        'aria-label': 'Timezone',
        'defaultValue': 'Europe/Paris',
        // A fixed date gives the same UTC offset in every season: Paris reads +01:00 on this date
        'referenceDate': '2026-01-15',
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'aria-label': 'Timezone',
    },
    render: ({ defaultValue: _defaultValue, ...args }) => {
        const [value, setValue] = useState<string | null>(null);

        return <TimezoneSelector {...args} value={value} onChange={(_event, nextValue) => setValue(nextValue)}/>;
    },
} satisfies Story;

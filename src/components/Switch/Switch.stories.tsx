import { useState } from 'react';

import { Switch } from './index';
import markdownNotes from './Switch.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Switch',
    component: Switch,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A setting that takes effect immediately, without a save step.',
        docs: { description: { component: markdownNotes } },
    // When enabled, the controlledSwitch doesn't work anymore. maybe it's fixed with storybook 7.4 (https://github.com/storybookjs/storybook/pull/23804)
    // Actions: {argTypesRegex: '^on.*'}
    },
    args: {
        'aria-label': 'switch component',
    },
} satisfies Meta<typeof Switch>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Setting' },
} satisfies Story;

export const Overview = {
    args: { 'aria-label': 'Setting' },
    render: args => (
        <section className="storyGrid">
            <Switch {...args} data-state="default"/>
            <Switch {...args} data-state="hover"/>
            <Switch {...args} data-state="active"/>
            <Switch {...args} data-state="focus-visible"/>
            <Switch {...args} isDisabled data-state="disabled"/>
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
    args: { 'aria-label': 'Setting' },
    render: (args) => {
        const [checked, setChecked] = useState(false);
        return <Switch {...args} checked={checked} onChange={(event, value, isChecked) => setChecked(isChecked)}/>;
    },
} satisfies Story;

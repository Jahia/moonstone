import { useState } from 'react';

import markdownNotes from './Checkbox.md?raw';
import { checkboxSizes } from './Checkbox.types';
import { Checkbox } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Checkbox',
    component: Checkbox,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A bare checkbox whose label is shown elsewhere.',
        docs: { description: { component: markdownNotes } },
    // When enabled, the controlledCheckbox doesn't work anymore. maybe it's fixed with storybook 7.4 (https://github.com/storybookjs/storybook/pull/23804)
    // Actions: {argTypesRegex: '^on.*'}
    },
} satisfies Meta<typeof Checkbox>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { 'aria-label': 'Select row' },
} satisfies Story;

export const Overview = {
    args: { 'aria-label': 'Select row', 'indeterminate': true },
    render: args => (
        <section className="storyGrid">
            <Checkbox {...args} data-state="default"/>
            <Checkbox {...args} data-state="hover"/>
            <Checkbox {...args} data-state="active"/>
            <Checkbox {...args} data-state="focus-visible"/>
            <Checkbox {...args} isDisabled data-state="disabled"/>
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
    args: { 'aria-label': 'Select row', 'indeterminate': true },
    render: args => (
        <section className="storyGrid">
            {checkboxSizes.map(size => <Checkbox key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Select row' },
    render: (args) => {
        const [checked, setChecked] = useState(false);
        return <Checkbox {...args} checked={checked} onChange={(event, value, isChecked) => setChecked(isChecked)}/>;
    },
} satisfies Story;

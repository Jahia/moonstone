import { useState } from 'react';

import { CheckboxItem } from './CheckboxItem';
import markdownNotes from './CheckboxItem.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/CheckboxItem',
    component: CheckboxItem,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        componentSubtitle: 'A labelled option the user opts into.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        // When enabled, the controlledCheckbox doesn't work anymore. maybe it's fixed with storybook 7.4 (https://github.com/storybookjs/storybook/pull/23804)
        // OnChange: {action: 'onChange'},
        onClick: { action: 'onClick' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} satisfies Meta<typeof CheckboxItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { id: 'include-subpages', label: 'Include subpages' },
} satisfies Story;

export const Overview = {
    args: {
        id: 'include-subpages',
        label: 'Include subpages',
        description: 'Use the storybook controls to update this element',
    },
    render: args => (
        <section className="storyGrid">
            <CheckboxItem {...args} data-state="default" id="include-subpages-default" label="Default"/>
            <CheckboxItem {...args} data-state="hover" id="include-subpages-hover" label="Hover"/>
            <CheckboxItem {...args} data-state="active" id="include-subpages-active" label="Active"/>
            <CheckboxItem {...args} data-state="focus-visible" id="include-subpages-focus-visible" label="Focus"/>
            <CheckboxItem
                {...args}
                isDisabled
                data-state="disabled"
                id="include-subpages-disabled"
                label="Disabled"
            />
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
    args: { id: 'include-subpages', label: 'Include subpages' },
    render: (args) => {
        const [checked, setChecked] = useState(false);
        return <CheckboxItem {...args} checked={checked} onChange={(event, value, isChecked) => setChecked(isChecked)}/>;
    },
} satisfies Story;

export const Playground = {
    render: (args) => {
        return <CheckboxItem {...args}/>;
    },

    args: {
        id: 'playground-item',
        label: 'Play with me',
        description: 'Use the storybook controls to update this element',
        value: 'playground-value',
    },
} satisfies Story;

import { useState } from 'react';

import { RadioGroup } from './index';
import markdownNotes from './RadioGroup.md?raw';
import { RadioItem } from './RadioItem';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/RadioGroup',
    component: RadioGroup,
    subcomponents: { RadioItem },
    parameters: {
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        componentSubtitle: 'Lets the user choose exactly one option.',
        docs: { description: { component: markdownNotes } },
        actions: { argTypesRegex: '^on.*' },
    },
    argTypes: {
        children: {
            table: {
                disable: true,
            },
        },
    },
} satisfies Meta<typeof RadioGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'name': 'visibility',
        'aria-label': 'Visibility',
        'children': [
            <RadioItem id="visibility-public" key="visibility-public" label="Public" value="public"/>,
            <RadioItem id="visibility-private" key="visibility-private" label="Private" value="private"/>,
        ],
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'name': 'visibility',
        'aria-label': 'Visibility',
        'children': [
            <RadioItem id="visibility-public" key="visibility-public" label="Public" value="public"/>,
            <RadioItem id="visibility-private" key="visibility-private" label="Private" value="private"/>,
        ],
    },
    render: (args) => {
        const [value, setValue] = useState('public');
        return <RadioGroup {...args} value={value} onChange={(event, selected) => setValue(selected)}/>;
    },
} satisfies Story;

export const NoDefaultValue = {
    render: args => (
        <RadioGroup {...args}>
            <RadioItem description="Miaouw" id="cat" label="Cat" value="cat"/>
            <RadioItem description="Ouah-ouah" id="dog" label="Dog" value="dog"/>
            <RadioItem
                isDisabled
                description="Disabled element"
                id="horse"
                label="Horse"
                value="horse"
            />
            <RadioItem id="bird" label="Bird without description" value="bird"/>
        </RadioGroup>
    ),

    args: {
        'name': 'no-default-value',
        'aria-label': 'Visibility',
        'children': [
            <RadioItem id="visibility-public" key="visibility-public" label="Public" value="public"/>,
            <RadioItem id="visibility-private" key="visibility-private" label="Private" value="private"/>,
        ],
    },
} satisfies Story;

export const WithDefaultValue = {
    render: args => (
        <RadioGroup {...args}>
            <RadioItem description="Miaouw" id="cat" label="Cat" value="cat"/>
            <RadioItem description="Ouah-ouah" id="dog" label="Dog" value="dog"/>
            <RadioItem
                isDisabled
                description="Disabled element"
                id="horse"
                label="Horse"
                value="horse"
            />
            <RadioItem id="bird" label="Bird without description" value="bird"/>
        </RadioGroup>
    ),

    args: {
        'name': 'default-value',
        'aria-label': 'Visibility',
        'defaultValue': 'dog',
        'children': [
            <RadioItem id="visibility-public" key="visibility-public" label="Public" value="public"/>,
            <RadioItem id="visibility-private" key="visibility-private" label="Private" value="private"/>,
        ],
    },
} satisfies Story;

export const Disabled = {
    render: args => (
        <RadioGroup {...args}>
            <RadioItem description="Miaouw" id="cat" label="Cat" value="cat"/>
            <RadioItem description="Ouah-ouah" id="dog" label="Dog" value="dog"/>
            <RadioItem
                isDisabled
                description="Disabled element"
                id="horse"
                label="Horse"
                value="horse"
            />
            <RadioItem id="bird" label="Bird without description" value="bird"/>
        </RadioGroup>
    ),

    args: {
        'name': 'disabled',
        'aria-label': 'Visibility',
        'isDisabled': true,
        'children': [
            <RadioItem id="visibility-public" key="visibility-public" label="Public" value="public"/>,
            <RadioItem id="visibility-private" key="visibility-private" label="Private" value="private"/>,
        ],
    },
} satisfies Story;

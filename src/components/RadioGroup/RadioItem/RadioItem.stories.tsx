import { RadioGroup } from '../index';
import { RadioItem } from './index';
import markdownNotes from './RadioItem.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/RadioItem',
    component: RadioItem,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'One option of a RadioGroup.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof RadioItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { id: 'visibility-private', label: 'Private', value: 'private' },
    render: args => (
        <RadioGroup aria-label="Visibility" defaultValue="private" name="visibility">
            <RadioItem id="visibility-public" label="Public" value="public"/>
            <RadioItem {...args}/>
        </RadioGroup>
    ),
} satisfies Story;

export const Overview = {
    args: {
        id: 'visibility-public',
        label: 'Public',
        value: 'public',
        description: 'Use the storybook controls to update this element',
    },
    render: args => (
        <section className="storyGrid">
            <RadioGroup aria-label="Visibility" name="visibility">
                <RadioItem {...args} data-state="default" id="visibility-public-default" label="Default"/>
                <RadioItem {...args} data-state="hover" id="visibility-public-hover" label="Hover"/>
                <RadioItem {...args} data-state="active" id="visibility-public-active" label="Active"/>
                <RadioItem {...args} data-state="focus-visible" id="visibility-public-focus-visible" label="Focus"/>
                <RadioItem
                    {...args}
                    isDisabled
                    data-state="disabled"
                    id="visibility-public-disabled"
                    label="Disabled"
                />
            </RadioGroup>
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

export const Playground = {
    render: (args) => {
        return (
            <RadioGroup name="playground-name">
                <RadioItem {...args}/>
                <RadioItem
                    description="Description of the radio"
                    id="radio"
                    label="Radio"
                    value="radio"
                />
            </RadioGroup>
        );
    },

    args: {
        id: 'playground-item',
        label: 'Play with me',
        description: 'Use the storybook controls to update this element',
        value: 'playground-value',
    },
} satisfies Story;

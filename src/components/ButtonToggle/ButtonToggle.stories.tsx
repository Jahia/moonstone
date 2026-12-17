import { useState } from 'react';

import markdownNotes from './ButtonToggle.md?raw';
import { buttonToggleSizes } from './ButtonToggle.types';
import { ButtonToggle } from './index';
import { Apps, Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ButtonToggle',
    component: ButtonToggle,
    tags: ['interactive', 'test-dark-theme'],

    parameters: {
        componentSubtitle: 'An action that stays on until the user toggles it.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof ButtonToggle>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Toggle side panel',
    },
} satisfies Story;

export const Overview = {
    args: {
        label: 'Toggle side panel',
        iconStart: <Love/>,
        iconEnd: <Love/>,
    },
    render: args => (
        <section className="storyGrid">
            <ButtonToggle {...args} data-state="default" label="Default"/>
            <ButtonToggle {...args} data-state="hover" label="Hover"/>
            <ButtonToggle {...args} data-state="active" label="Active"/>
            <ButtonToggle {...args} data-state="focus-visible" label="Focus"/>
            <ButtonToggle {...args} isDisabled data-state="disabled" label="Disabled"/>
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
        label: 'Toggle side panel',
        iconStart: <Love/>,
        iconEnd: <Love/>,
    },
    render: args => (
        <section className="storyGrid">
            {buttonToggleSizes.map(size => <ButtonToggle key={size} {...args} label={size} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Reversed = {
    args: {
        label: 'Toggle side panel',
        iconStart: <Love/>,
        iconEnd: <Love/>,
        isReversed: true,
    },
    render: args => (
        <section className="storyGrid">
            <ButtonToggle {...args} data-state="default" label="Default"/>
            <ButtonToggle {...args} data-state="hover" label="Hover"/>
            <ButtonToggle {...args} data-state="active" label="Active"/>
            <ButtonToggle {...args} data-state="focus-visible" label="Focus"/>
            <ButtonToggle {...args} isDisabled data-state="disabled" label="Disabled"/>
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
    args: {
        label: 'Toggle side panel',
    },
    render: (args) => {
        const [isPressed, setIsPressed] = useState(false);
        return <ButtonToggle {...args} isPressed={isPressed} onChange={(event, value) => setIsPressed(value)}/>;
    },
} satisfies Story;

export const Pressed = {
    args: {
        iconStart: <Apps/>,
        label: 'ButtonToggle',
        defaultPressed: true,
    },
} satisfies Story;

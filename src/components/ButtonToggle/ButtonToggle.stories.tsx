import markdownNotes from './ButtonToggle.md?raw';
import { ButtonToggle } from './index';
import { Apps } from '~/icons';

import type { ButtonToggleProps } from './ButtonToggle.types';
import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta: Meta<typeof ButtonToggle> = {
    title: 'Components/ButtonToggle',
    component: ButtonToggle,
    tags: ['interactive', 'test-dark-theme'],

    parameters: {
        componentSubtitle: 'An action that stays on until the user toggles it.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
    },
};
export default meta;

type Story = StoryObj<ButtonToggleProps>;

export const Default: Story = {
    args: {
        iconStart: <Apps/>,
        label: 'ButtonToggle',
    },
};

export const Pressed: Story = {
    args: {
        iconStart: <Apps/>,
        label: 'ButtonToggle',
        isPressed: true,
    },
};

export const Disabled: Story = {
    args: {
        iconStart: <Apps/>,
        label: 'ButtonToggle',
        isDisabled: true,
    },
};

export const States: Story = {
    render: args => (
        <section className="storyGrid">
            <ButtonToggle {...args} data-state="default" label="Default"/>
            <ButtonToggle {...args} data-state="hover" label="Hover"/>
            <ButtonToggle {...args} data-state="active" label="Active"/>
            <ButtonToggle {...args} data-state="focus-visible" label="Focus"/>
            <ButtonToggle {...args} isDisabled data-state="disabled" label="Disabled"/>
            <ButtonToggle {...args} isPressed label="Pressed"/>
            <ButtonToggle {...args} isPressed data-state="pressed-hover" label="Pressed and hover"/>
            <ButtonToggle {...args} isPressed data-state="pressed-active" label="Pressed and active"/>
            <ButtonToggle {...args} isPressed data-state="pressed-focus-visible" label="Pressed and focus"/>
        </section>
    ),

    args: {
        iconStart: <Apps/>,
    },

    parameters: {
        pseudo: {
            hover: ['[data-state="hover"]', '[data-state="pressed-hover"]'],
            active: ['[data-state="active"]', '[data-state="pressed-active"]'],
            focusVisible: ['[data-state="focus-visible"]', '[data-state="pressed-focus-visible"]'],
        },
        controls: { exclude: ['label', 'isDisabled', 'isPressed'] },
    },
};

import markdownNotes from './ButtonGroup.md?raw';
import { ButtonGroup } from './index';
import { Button } from '~/components/Button';
import { ChevronDown } from '~/icons';

import type { ButtonGroupProps } from './ButtonGroup.types';
import type { Meta, StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/ButtonGroup',
    component: ButtonGroup,
    tags: ['test-dark-theme'],

    parameters: {
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        componentSubtitle: 'Related actions, joined as one unit.',
        actions: { argTypesRegex: '^on.*' },
    },
} as Meta<typeof ButtonGroup>;

export const Default: StoryObj<ButtonGroupProps> = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="one" onClick={() => null}/>
            <Button label="two" onClick={() => null}/>
            <Button label="three" onClick={() => null}/>
        </ButtonGroup>
    ),

    args: {
        size: 'big',
    },
};

export const ButtonWithActions: StoryObj<ButtonGroupProps> = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="Actions" onClick={() => null}/>
            <Button aria-label="button with down arrow icon" icon={<ChevronDown/>} onClick={() => null}/>
        </ButtonGroup>
    ),

    args: {
        color: 'accent',
        size: 'big',
    },
};

export const ButtonOutlinedWithActions: StoryObj<ButtonGroupProps> = {
    ...ButtonWithActions,

    args: {
        color: 'accent',
        size: 'big',
        variant: 'outlined',
    },
};

export const ButtonGroupWith1Button: StoryObj<ButtonGroupProps> = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="Actions" onClick={() => null}/>
        </ButtonGroup>
    ),

    args: {
        color: 'accent',
        size: 'big',
    },
};

export const States: StoryObj<ButtonGroupProps> = {
    render: args => (
        <div style={{ padding: '8px' }}>
            <ButtonGroup {...args}>
                <Button data-state="default" label="Default"/>
                <Button data-state="hover" label="Hover"/>
                <Button data-state="active" label="Active"/>
                <Button data-state="focus-visible" label="Focus"/>
                <Button isDisabled data-state="disabled" label="Disabled"/>
            </ButtonGroup>
        </div>
    ),

    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
};

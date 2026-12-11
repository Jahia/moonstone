import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import { Menu, MenuItem } from './index';
import markdownNotes from './MenuItem.md?raw';
import { Button } from '~/components';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/MenuItem',
    component: MenuItem,
    tags: ['interactive'],
    parameters: {
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'One entry of a Menu.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof MenuItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { label: 'Edit' },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <Menu isDisplayed={isOpen} onClose={() => setIsOpen(false)}>
                    <MenuItem {...args}/>
                </Menu>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const OverviewDefault = {
    args: { label: 'Edit', iconStart: <Love/>, iconEnd: <Love/> },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <section className="storyGrid">
                    <Menu isDisplayed={isOpen} onClose={() => setIsOpen(false)}>
                        <MenuItem {...args} data-state="default" label="Default"/>
                        <MenuItem {...args} data-state="hover" label="Hover"/>
                        <MenuItem {...args} data-state="active" label="Active"/>
                        <MenuItem {...args} data-state="focus-visible" label="Focus"/>
                        <MenuItem {...args} isDisabled data-state="disabled" label="Disabled"/>
                    </Menu>
                </section>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewTitle = {
    args: { label: 'Edit', iconStart: <Love/>, iconEnd: <Love/>, variant: 'title' },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <section className="storyGrid">
                    <Menu isDisplayed={isOpen} onClose={() => setIsOpen(false)}>
                        <MenuItem {...args} data-state="default" label="Default"/>
                        <MenuItem {...args} data-state="hover" label="Hover"/>
                        <MenuItem {...args} data-state="active" label="Active"/>
                        <MenuItem {...args} data-state="focus-visible" label="Focus"/>
                        <MenuItem {...args} isDisabled data-state="disabled" label="Disabled"/>
                    </Menu>
                </section>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

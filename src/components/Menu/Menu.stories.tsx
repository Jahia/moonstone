import clsx from 'clsx';
import React, { useRef, useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import { Menu, MenuItem } from './index';
import markdownNotes from './Menu.md?raw';
import imgHorizontalSmall from '~/__storybook__/assets/img-horizontal-small.webp';
import imgHorizontal from '~/__storybook__/assets/img-horizontal.webp';
import imgSquareSmall from '~/__storybook__/assets/img-square-small.webp';
import imgSquare from '~/__storybook__/assets/img-square.webp';
import imgVerticalSmall from '~/__storybook__/assets/img-vertical-small.webp';
import imgVertical from '~/__storybook__/assets/img-vertical.webp';
import { Button, Separator } from '~/components';
import { layout } from '~/globals/css-utils.js';

import type { AnchorPosition } from './Menu.types';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Menu',
    component: Menu,
    tags: ['overlay'],
    subcomponents: { MenuItem },
    parameters: {
        componentSubtitle: 'Shows a floating list of actions.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Menu>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        isDisplayed: false,
        children: [
            <MenuItem key="edit" label="Edit"/>,
            <MenuItem key="delete" label="Delete"/>,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        const buttonRef = useRef<HTMLButtonElement>(null);
        return (
            <>
                <Button label="Open menu" ref={buttonRef} onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} anchorEl={buttonRef} onClose={() => setIsOpen(false)}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
    // The menu opens below its button only when the body is taller than the menu
    parameters: { layout: 'centered' },
} satisfies Story;

export const Reversed = {
    args: {
        hasSearch: true,
        isDisplayed: false,
        maxHeight: '250px',
        searchEmptyText: 'Oh no! It seems like that doesn\'t exist.',
        style: { zIndex: 10000 },
        children: [
            <MenuItem key="title" label="Base items" variant="title"/>,
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
            <MenuItem key="item4" label="Item4"/>,
            <MenuItem key="item5" label="Item5"/>,
            <MenuItem key="item6" label="Item6"/>,
            <MenuItem key="item7" label="Item7"/>,
            <MenuItem key="item8" label="Item8"/>,
            <MenuItem key="item9" label="Item9"/>,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div
                className="moonstone-reversed"
                style={{
                    transform: 'scale(1)',
                    height: '100vh',
                    background: 'var(--moon-color-gray_dark)',
                }}
            >
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} onClose={() => setIsOpen(false)}/>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const Grouped = {
    args: {
        isDisplayed: false,
        maxHeight: '250px',
        children: [
            <MenuItem key="base" label="Base items" variant="title"/>,
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
            <Separator key="separator"/>,
            <MenuItem key="variants" label="Variants" variant="title"/>,
            <MenuItem isHover key="hover" label="Item3 - Hover"/>,
            <MenuItem isDisabled key="disabled" label="Item3 - Disabled"/>,
            <MenuItem isHighlighted key="highlighted" label="Item3 - Highlighted"/>,
            <MenuItem isSelected key="selected" label="Item4 - Selected"/>,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        const buttonRef = useRef<HTMLButtonElement>(null);
        return (
            <>
                <Button label="Open menu" ref={buttonRef} onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} anchorEl={buttonRef} onClose={() => setIsOpen(false)}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
    // The menu opens below its button only when the body is taller than the menu
    parameters: { layout: 'centered' },
} satisfies Story;

export const ContextualMenu = {
    args: {
        isDisplayed: false,
        children: [
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
        ],
    },
    render: (args) => {
        const [isDisplayed, setIsDisplayed] = useState<boolean>(false);
        const [menuPosition, setMenuPosition] = useState<AnchorPosition>();

        const handleOnClick = (e: React.MouseEvent) => {
            if (isDisplayed) {
                handleClose();
            } else {
                setIsDisplayed(true);
                setMenuPosition({
                    top: e.clientY,
                    left: e.clientX,
                });
            }
        };

        const handleClose = () => {
            setIsDisplayed(false);
        };

        return (
            // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions -- a click anywhere opens the menu
            <div
                className={clsx('flexRow_center', 'alignCenter', layout.flexRow_center, layout.alignCenter)}
                style={{ transform: 'scale(1)', height: '100vh' }}
                onClick={handleOnClick}
            >
                <p>Click somewhere to display the menu, another click close it</p>
                <Menu
                    {...args}
                    isDisplayed={isDisplayed}
                    anchorPosition={menuPosition}
                    onClose={handleClose}
                />
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByText('Click somewhere to display the menu, another click close it'));
        await screen.findByRole('list');
    },
} satisfies Story;

export const AnchorElOrigin = {
    args: {
        isDisplayed: false,
        children: [
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
        ],
    },
    render: (args) => {
        const [isDisplayed, setIsDisplayed] = useState(false);
        const [anchorEl, setAnchorEl] = useState(null);
        const buttonEl = React.useRef();

        const handleOnClick = () => {
            setAnchorEl(buttonEl);
            if (isDisplayed) {
                handleClose();
            } else {
                setIsDisplayed(true);
            }
        };

        const handleClose = () => {
            setIsDisplayed(false);
        };

        return (
            <>
                <button
                    ref={buttonEl}
                    style={{ margin: '90px', width: '100px', height: '100px' }}
                    type="button"
                    onClick={handleOnClick}
                >
                    Display menu
                </button>
                <Menu
                    {...args}
                    isDisplayed={isDisplayed}
                    anchorEl={anchorEl}
                    onClose={handleClose}
                />
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Display menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const PositionAbsolute = {
    args: {
        isDisplayed: false,
        anchorPosition: { top: 4, left: 0 },
        position: 'absolute',
        children: [
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <div
                    style={{
                        position: 'relative',
                        transform: 'translate(90px, 90px)',
                        width: '100px',
                        height: '100px',
                    }}
                >
                    <div
                        style={{
                            height: '100%',
                            width: '100%',
                            backgroundColor: 'var(--moon-color-accent_light_plain40)',
                            cursor: 'pointer',
                            padding: '10px',
                        }}
                    >
                        Parent div is position: relative.
                    </div>
                    <Menu {...args} isDisplayed={isOpen} onClose={() => setIsOpen(false)}/>
                </div>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const BigImageMenuItems = {
    args: {
        isDisplayed: false,
        maxHeight: '440px',
        maxWidth: '400px',
        style: { zIndex: 10000 },
        children: [
            <MenuItem key="title" label="Menu Items with Big Images Title" variant="title"/>,
            <MenuItem
                image={<img alt="big vertical placeholder" src={imgVertical}/>}
                imageSize="big"
                key="vertical"
                label="Big image MenuItem"
            />,
            <MenuItem
                image={<img alt="big horizontal placeholder" src={imgHorizontal}/>}
                imageSize="big"
                key="horizontal"
                label="Big image MenuItem"
            />,
            <MenuItem
                isSelected
                image={<img alt="big square placeholder" src={imgSquare}/>}
                imageSize="big"
                key="square"
                label="Big image MenuItem - selected"
            />,
            <MenuItem
                image={<img alt="big vertical placeholder" src={imgVertical}/>}
                imageSize="big"
                key="vertical-long"
                label="Big image MenuItem - lots of words lots of words lots of words"
            />,
            <MenuItem
                image={<img alt="big horizontal placeholder" src={imgHorizontal}/>}
                imageSize="big"
                key="horizontal-long"
                label="Big image MenuItem - lots of words lots of words lots of words"
            />,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div style={{ transform: 'scale(1)', height: '100vh' }}>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} onClose={() => setIsOpen(false)}/>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const SmallImageMenuItems = {
    args: {
        isDisplayed: false,
        maxHeight: '320px',
        maxWidth: '264px',
        style: { zIndex: 10000 },
        children: [
            <MenuItem key="title" label="Menu Items with Small Images Title" variant="title"/>,
            <MenuItem
                image={<img alt="small vertical placeholder" src={imgVerticalSmall}/>}
                imageSize="small"
                key="vertical"
                label="Small image MenuItem"
            />,
            <MenuItem
                image={<img alt="small horizontal placeholder" src={imgHorizontalSmall}/>}
                imageSize="small"
                key="horizontal"
                label="Small image MenuItem"
            />,
            <MenuItem
                isSelected
                image={<img alt="small square placeholder" src={imgSquareSmall}/>}
                imageSize="small"
                key="square"
                label="Small image MenuItem - selected"
            />,
            <MenuItem
                image={<img alt="small vertical placeholder" src={imgVerticalSmall}/>}
                imageSize="small"
                key="vertical-long"
                label="Small image MenuItem - lots of words lots of words lots of words"
            />,
            <MenuItem
                image={<img alt="small horizontal placeholder" src={imgHorizontalSmall}/>}
                imageSize="small"
                key="horizontal-long"
                label="Small image MenuItem - lots of words lots of words lots of words"
            />,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div style={{ transform: 'scale(1)', height: '100vh', contain: 'strict' }}>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} onClose={() => setIsOpen(false)}/>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const WithSearch = {
    args: {
        hasSearch: true,
        isDisplayed: false,
        maxHeight: '250px',
        searchEmptyText: 'Oh no! It seems like that doesn\'t exist.',
        style: { zIndex: 10000 },
        children: [
            <MenuItem key="title" label="Base items" variant="title"/>,
            <MenuItem key="item1" label="Item1"/>,
            <MenuItem key="item2" label="Item2"/>,
            <MenuItem key="item3" label="Item3"/>,
            <MenuItem key="item4" label="Item4"/>,
            <MenuItem key="item5" label="Item5"/>,
            <MenuItem key="item6" label="Item6"/>,
            <MenuItem key="item7" label="Item7"/>,
            <MenuItem key="item8" label="Item8"/>,
            <MenuItem key="item9" label="Item9"/>,
        ],
    },
    render: (args) => {
        const [isOpen, setIsOpen] = useState(false);
        return (
            <div style={{ transform: 'scale(1)', height: '100vh' }}>
                <Button label="Open menu" onClick={() => setIsOpen(true)}/>
                <Menu {...args} isDisplayed={isOpen} onClose={() => setIsOpen(false)}/>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open menu' }));
        await screen.findByRole('list');
    },
} satisfies Story;

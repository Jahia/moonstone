import clsx from 'clsx';
import React, { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import { Menu, MenuItem } from './index';
import markdownNotes from './Menu.md?raw';
import imgHorizontalSmall from '~/__storybook__/assets/img-horizontal-small.webp';
import imgHorizontal from '~/__storybook__/assets/img-horizontal.webp';
import imgSquareSmall from '~/__storybook__/assets/img-square-small.webp';
import imgSquare from '~/__storybook__/assets/img-square.webp';
import imgVerticalSmall from '~/__storybook__/assets/img-vertical-small.webp';
import imgVertical from '~/__storybook__/assets/img-vertical.webp';
import { Separator } from '~/components';
import { layout } from '~/globals/css-utils.js';

import type { AnchorPosition, MenuProps } from './Menu.types';
import type { StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/Menu',
    component: Menu,
    tags: ['overlay'],
    subcomponents: { MenuItem },
    parameters: {
        componentSubtitle: 'Shows a floating list of actions.',
        docs: { description: { component: markdownNotes } },
    },
};

export const Default: StoryObj<MenuProps> = {
    render: args => (
        <Menu {...args}>
            <MenuItem label="Base items" variant="title"/>
            <MenuItem label="Item1"/>
            <MenuItem label="Item2"/>
            <MenuItem label="Item3"/>
            <Separator/>
            <MenuItem label="Variants" variant="title"/>
            <MenuItem isHover label="Item3 - Hover"/>
            <MenuItem isDisabled label="Item3 - Disabled"/>
            <MenuItem isHighlighted label="Item3 - Highlighted"/>
            <MenuItem isSelected label="Item4 - Selected"/>
        </Menu>
    ),

    args: {
        isDisplayed: true,
        maxHeight: '250px',
        style: { zIndex: 10000 },
    },
};

export const ContextualMenu: StoryObj<MenuProps> = {
    // userEvent.click sends no coordinates, and the menu opens where the page is clicked: click the centre of the text
    play: async ({ canvasElement }) => {
        const text = within(canvasElement).getByText('Click somewhere to display the menu, another click close it');
        const rect = text.getBoundingClientRect();
        await userEvent.pointer({
            keys: '[MouseLeft]',
            target: text,
            coords: {
                clientX: rect.x + (rect.width / 2),
                clientY: rect.y + (rect.height / 2),
            },
        });
        await screen.findByRole('list');
    },
    render: () => {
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
                    isDisplayed={isDisplayed}
                    anchorPosition={menuPosition}
                    onClose={handleClose}
                >
                    <MenuItem label="Item1"/>
                    <MenuItem label="Item2"/>
                    <MenuItem label="Item3"/>
                </Menu>
            </div>
        );
    },
};

export const AnchorElOrigin: StoryObj<MenuProps> = {
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Display menu' }));
        await screen.findByRole('list');
    },
    render: () => {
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
                    isDisplayed={isDisplayed}
                    anchorEl={anchorEl}
                    anchorElOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                    anchorPosition={{ top: 0, left: 0 }}
                    transformElOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    onClose={handleClose}
                >
                    <MenuItem label="Item1"/>
                    <MenuItem label="Item2"/>
                    <MenuItem label="Item3"/>
                </Menu>
            </>
        );
    },
};

export const PositionAbsolute = () => {
    return (
    // <div style={{transform: 'scale(1)', height: '100vh'}}>
    // </div>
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
            <Menu
                isDisplayed
                anchorElOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                anchorPosition={{ top: 4, left: 0 }}
                position="absolute"
                transformElOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
            >
                <MenuItem label="Item1"/>
                <MenuItem label="Item2"/>
                <MenuItem label="Item3"/>
            </Menu>
        </div>
    );
};

export const BigImageMenuItems = () => (
    <div style={{ transform: 'scale(1)', height: '100vh' }}>
        <Menu
            isDisplayed
            maxHeight="440px"
            maxWidth="400px"
            style={{ zIndex: 10000 }}
        >
            <MenuItem label="Menu Items with Big Images Title" variant="title"/>
            <MenuItem
                image={<img alt="big vertical placeholder" src={imgVertical}/>}
                imageSize="big"
                label="Big image MenuItem"
            />
            <MenuItem
                image={<img alt="big horizontal placeholder" src={imgHorizontal}/>}
                imageSize="big"
                label="Big image MenuItem"
            />
            <MenuItem
                isSelected
                image={<img alt="big square placeholder" src={imgSquare}/>}
                imageSize="big"
                label="Big image MenuItem - selected"
            />
            <MenuItem
                image={<img alt="big vertical placeholder" src={imgVertical}/>}
                imageSize="big"
                label="Big image MenuItem - lots of words lots of words lots of words"
            />
            <MenuItem
                image={<img alt="big horizontal placeholder" src={imgHorizontal}/>}
                imageSize="big"
                label="Big image MenuItem - lots of words lots of words lots of words"
            />
        </Menu>
    </div>
);

export const SmallImageMenuItems = () => (
    <div style={{ transform: 'scale(1)', height: '100vh', contain: 'strict' }}>
        <Menu
            isDisplayed
            maxHeight="320px"
            maxWidth="264px"
            style={{ zIndex: 10000 }}
        >
            <MenuItem label="Menu Items with Small Images Title" variant="title"/>
            <MenuItem
                image={<img alt="small vertical placeholder" src={imgVerticalSmall}/>}
                imageSize="small"
                label="Small image MenuItem"
            />
            <MenuItem
                image={<img alt="small horizontal placeholder" src={imgHorizontalSmall}/>}
                imageSize="small"
                label="Small image MenuItem"
            />
            <MenuItem
                isSelected
                image={<img alt="small square placeholder" src={imgSquareSmall}/>}
                imageSize="small"
                label="Small image MenuItem - selected"
            />
            <MenuItem
                image={<img alt="small vertical placeholder" src={imgVerticalSmall}/>}
                imageSize="small"
                label="Small image MenuItem - lots of words lots of words lots of words"
            />
            <MenuItem
                image={<img alt="small horizontal placeholder" src={imgHorizontalSmall}/>}
                imageSize="small"
                label="Small image MenuItem - lots of words lots of words lots of words"
            />
        </Menu>
    </div>
);

export const WithSearch = () => (
    <div style={{ transform: 'scale(1)', height: '100vh' }}>
        <Menu
            hasSearch
            isDisplayed
            maxHeight="250px"
            searchEmptyText="Oh no! It seems like that doesn't exist."
            style={{ zIndex: 10000 }}
        >
            <MenuItem label="Base items" variant="title"/>
            <MenuItem label="Item1"/>
            <MenuItem label="Item2"/>
            <MenuItem label="Item3"/>
            <MenuItem label="Item4"/>
            <MenuItem label="Item5"/>
            <MenuItem label="Item6"/>
            <MenuItem label="Item7"/>
            <MenuItem label="Item8"/>
            <MenuItem label="Item9"/>
        </Menu>
    </div>
);

export const Reversed = () => (
    <div
        className="moonstone-reversed"
        style={{
            transform: 'scale(1)',
            height: '100vh',
            background: 'var(--moon-color-gray_dark)',
        }}
    >
        <Menu
            hasSearch
            isDisplayed
            maxHeight="250px"
            searchEmptyText="Oh no! It seems like that doesn't exist."
            style={{ zIndex: 10000 }}
        >
            <MenuItem label="Base items" variant="title"/>
            <MenuItem label="Item1"/>
            <MenuItem label="Item2"/>
            <MenuItem label="Item3"/>
            <MenuItem label="Item4"/>
            <MenuItem label="Item5"/>
            <MenuItem label="Item6"/>
            <MenuItem label="Item7"/>
            <MenuItem label="Item8"/>
            <MenuItem label="Item9"/>
        </Menu>
    </div>
);

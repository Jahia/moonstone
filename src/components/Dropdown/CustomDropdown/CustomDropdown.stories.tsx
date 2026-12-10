import { screen, userEvent, within } from 'storybook/test';

import { CustomDropdown } from './CustomDropdown';
import markdownNotes from './CustomDropdown.md?raw';
import { Button, Dropdown, MenuItem, Separator, Typography } from '~/components';
import { buttonSizes } from '~/components/Button/Button.types';
import { dropdownData } from '~/data';
import { Love, Widgets } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/CustomDropdown',
    component: CustomDropdown,
    tags: ['beta', 'interactive', 'combobox'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'Opens a menu of custom content from a button.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof CustomDropdown>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Filters',
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
} satisfies Story;

export const OverviewGhost = {
    args: {
        label: 'Filters',
        icon: <Love/>,
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <section className="storyGrid">
            <CustomDropdown {...args} data-state="default" label="Default"/>
            <CustomDropdown {...args} data-state="hover" label="Hover"/>
            <CustomDropdown {...args} data-state="active" label="Active"/>
            <CustomDropdown {...args} data-state="focus-visible" label="Focus"/>
            <CustomDropdown {...args} isDisabled data-state="disabled" label="Disabled"/>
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

export const OverviewOutlined = {
    args: {
        label: 'Filters',
        icon: <Love/>,
        variant: 'outlined',
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <section className="storyGrid">
            <CustomDropdown {...args} data-state="default" label="Default"/>
            <CustomDropdown {...args} data-state="hover" label="Hover"/>
            <CustomDropdown {...args} data-state="active" label="Active"/>
            <CustomDropdown {...args} data-state="focus-visible" label="Focus"/>
            <CustomDropdown {...args} isDisabled data-state="disabled" label="Disabled"/>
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
        label: 'Filters',
        icon: <Love/>,
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <section className="storyGrid">
            {buttonSizes.map(size => <CustomDropdown key={size} {...args} label={size} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const IconButtonWithText = {
    args: {
        'label': '',
        'icon': <Love/>,
        'aria-label': 'text dropdown',
        'children': (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
} satisfies Story;

export const WithButtons = {
    args: {
        label: 'Dropdown with buttons',
        icon: <Widgets/>,
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <CustomDropdown {...args}>
            <Button label="Valeur 1"/>
            <Button label="Valeur 2"/>
        </CustomDropdown>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Dropdown with buttons' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const MultipleChoices = {
    args: {
        label: 'Dropdown with buttons',
        icon: <Widgets/>,
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <CustomDropdown {...args}>
            <Button label="Valeur 1"/>
            <Button label="Valeur 2"/>
            <Button label="Valeur 3"/>
            <Button label="Valeur 4"/>
        </CustomDropdown>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Dropdown with buttons' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const SortingDropdown = {
    args: {
        label: 'Sorting dropdown',
        icon: <Love/>,
        variant: 'outlined',
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
    render: args => (
        <CustomDropdown {...args}>
            <MenuItem label="Sort by" variant="title"/>
            <Dropdown
                data={dropdownData}
                value="4"
                variant="outlined"
            />
            <Separator spacing="medium"/>
            <MenuItem label="Direction" variant="title"/>
            <Dropdown
                data={dropdownData}
                value="asc"
                variant="outlined"
            />
        </CustomDropdown>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Sorting dropdown' }));
        await screen.findByRole('list');
    },
} satisfies Story;

import { screen, userEvent, within } from 'storybook/test';

import { Tooltip } from './index';
import markdownNotes from './Tooltip.md?raw';
import placeholder from '~/__storybook__/assets/img-placeholder.jpg';
import { Badge, Button, Chip, PrimaryNav, PrimaryNavItem, PrimaryNavItemsGroup } from '~/components';
import { Apps, Feather, Home, Person, Profile, Setting } from '~/icons';

import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/Tooltip',
    component: Tooltip,
    tags: ['new', 'overlay'],
    parameters: {
        componentSubtitle: 'A short hint attached to an element.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        actions: { argTypesRegex: '^on.*' },
    },
} as Meta<typeof Tooltip>;

const Template: StoryFn<typeof Tooltip> = args => (
    <Tooltip label="Tooltip" {...args}/>
);

type Story = StoryObj<typeof Tooltip>;
export const IconButtonTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Home' }));
        await screen.findByRole('tooltip');
    },
    args: {
        label: 'Home',
        children: <Button aria-label="Home" icon={<Home/>} variant="outlined"/>,
    },
};

export const ButtonTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Home button' }));
        await screen.findByRole('tooltip');
    },
    args: {
        label: 'Home',
        children: <Button icon={<Home/>} label="Home button" variant="outlined"/>,
    },
};

export const DisabledButtonTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Disabled button' }));
        await screen.findByRole('tooltip');
    },
    args: {
        children: <Button isDisabled icon={<Home/>} label="Disabled button" variant="outlined"/>,
    },
};

export const LongTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByRole('button', { name: 'Home' }));
        await screen.findByRole('tooltip');
    },
    args: {
        label: 'Very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very very long tooltip',
        children: <Button aria-label="Home" icon={<Home/>} variant="outlined"/>,
    },
};

export const ChipTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByText('Chip'));
        await screen.findByRole('tooltip');
    },
    args: {
        children: <Chip icon={<Home/>} label="Chip"/>,
    },
};

export const TextTooltip: Story = {
    render: Template,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByText(/^Lorem ipsum/));
        await screen.findByRole('tooltip');
    },
    args: {
        label: 'That is a long text',
        children: <p style={{ width: '400px', margin: 0 }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc dictum velit orci, a condimentum erat eleifend vel. Nam eu urna in libero gravida consequat nec non elit. Nulla maximus vestibulum mauris, quis volutpat metus rutrum ac. In eu libero a justo vulputate viverra at quis lacus. Duis volutpat sapien ac rhoncus elementum. Quisque id mollis tellus. Nunc sit amet magna hendrerit, convallis risus vitae, condimentum ante.</p>,
    },
};

export const BadgeTooltip: Story = {
    render: Template,
    // A Badge has `pointer-events: none`: the hover reaches the wrapper of the tooltip, as with a mouse
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByText('Badge'), { pointerEventsCheck: 0 });
        await screen.findByRole('tooltip');
    },
    args: {
        children: <Badge label="Badge"/>,
    },
};

const PrimaryNavTemplate = () => {
    return (
        <div style={{ transform: 'scale(1)', height: '100vh' }}>
            <PrimaryNav
                bottom={(
                    <>
                        <PrimaryNavItemsGroup>
                            <Tooltip label="Tooltip">
                                <PrimaryNavItem icon={<Profile/>} label="Another bottom item"/>
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                        <PrimaryNavItemsGroup>
                            <Tooltip label="Tooltip">
                                <PrimaryNavItem icon={<Setting/>} label="Bottom item"/>
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                    </>
                )}
                headerCaption="development"
                headerLogo={<img alt="placeholder" height={30} src={placeholder}/>}
                top={(
                    <>
                        <PrimaryNavItemsGroup>
                            <Tooltip label="Tooltip">
                                <PrimaryNavItem
                                    isSelected
                                    icon={<Apps/>}
                                    label="NavItem selected"
                                />
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                        <PrimaryNavItemsGroup>
                            <Tooltip label="Tooltip">
                                <PrimaryNavItem
                                    icon={<Feather/>}
                                    label="Very very long long name with many characters"
                                />
                            </Tooltip>
                            <Tooltip label="Tooltip">
                                <PrimaryNavItem
                                    icon={<Person/>}
                                    label="My profile"
                                    subtitle="username as a subtitle"
                                />
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                    </>
                )}
            />
        </div>
    );
};

export const PrimaryNavTooltip: Story = {
    render: PrimaryNavTemplate,
    play: async ({ canvasElement }) => {
        await userEvent.hover(within(canvasElement).getByRole('button', { name: 'My profile username as a subtitle' }));
        await screen.findByRole('tooltip');
    },
};

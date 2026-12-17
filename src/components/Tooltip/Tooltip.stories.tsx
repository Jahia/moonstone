import { screen, userEvent, within } from 'storybook/test';

import { Tooltip } from './index';
import markdownNotes from './Tooltip.md?raw';
import placeholder from '~/__storybook__/assets/img-placeholder.jpg';
import { Button, PrimaryNav, PrimaryNavItem, PrimaryNavItemsGroup } from '~/components';
import { Apps, Feather, Home, Person, Profile, Setting } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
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
} satisfies Meta<typeof Tooltip>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Home',
        children: <Button aria-label="Home" icon={<Home/>}/>,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.hover(canvas.getByRole('button', { name: 'Home' }));
        await screen.findByRole('tooltip');
    },
} satisfies Story;

export const PrimaryNavTooltip = {
    args: {
        label: 'Tooltip',
        children: <Button aria-label="Home" icon={<Home/>}/>,
    },
    render: args => (
        <div style={{ transform: 'scale(1)', height: '100vh' }}>
            <PrimaryNav
                bottom={(
                    <>
                        <PrimaryNavItemsGroup>
                            <Tooltip {...args}>
                                <PrimaryNavItem icon={<Profile/>} label="Another bottom item"/>
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                        <PrimaryNavItemsGroup>
                            <Tooltip {...args}>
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
                            <Tooltip {...args}>
                                <PrimaryNavItem
                                    isSelected
                                    icon={<Apps/>}
                                    label="NavItem selected"
                                />
                            </Tooltip>
                        </PrimaryNavItemsGroup>
                        <PrimaryNavItemsGroup>
                            <Tooltip {...args}>
                                <PrimaryNavItem
                                    icon={<Feather/>}
                                    label="Very very long long name with many characters"
                                />
                            </Tooltip>
                            <Tooltip {...args}>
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
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.hover(canvas.getByRole('button', { name: 'NavItem selected' }));
        await screen.findByRole('tooltip');
    },
} satisfies Story;

import { fn, userEvent, within } from 'storybook/test';

import { PrimaryNav } from './index';
import markdownNotes from './PrimaryNav.md?raw';
import placeholder from '~/__storybook__/assets/img-placeholder.jpg';
import {
    Badge,
    Button,
    PrimaryNavItem,
    PrimaryNavItemsGroup,
} from '~/components';
import {
    Apps,
    Dashboard,
    Feather,
    Love,
    Person,
    Power,
    Profile,
    Setting,
    Star,
    Workflow,
} from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/PrimaryNav',
    component: PrimaryNav,
    tags: ['interactive', 'expandable'],
    subcomponents: { PrimaryNavItemsGroup, PrimaryNavItem },

    parameters: {
        componentSubtitle: 'The application\'s single top-level navigation.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof PrimaryNav>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        top: (
            <PrimaryNavItemsGroup>
                <PrimaryNavItem icon={<Dashboard/>} label="Dashboard"/>
                <PrimaryNavItem icon={<Person/>} label="Users"/>
            </PrimaryNavItemsGroup>
        ),
    },
} satisfies Story;

export const Overview = {
    args: {
        top: (
            <PrimaryNavItemsGroup>
                <PrimaryNavItem icon={<Dashboard/>} label="Dashboard"/>
                <PrimaryNavItem icon={<Person/>} label="Users"/>
            </PrimaryNavItemsGroup>
        ),
        headerLogo: <img alt="Placeholder logo" height="30" src={placeholder}/>,
        modeIcon: <Love/>,
        headerCaption: 'development',
        bottom: (
            <>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Profile/>} label="Another bottom item"/>
                </PrimaryNavItemsGroup>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Setting/>} label="Bottom item"/>
                </PrimaryNavItemsGroup>
            </>
        ),
    },
    render: args => (
        <section className="storyGrid">
            <PrimaryNav {...args} data-state="default"/>
            <PrimaryNav {...args} data-state="hover"/>
            <PrimaryNav {...args} data-state="active"/>
            <PrimaryNav {...args} data-state="focus-visible"/>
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

export const Expanded = {
    args: {
        top: (
            <PrimaryNavItemsGroup>
                <PrimaryNavItem icon={<Dashboard/>} label="Dashboard"/>
                <PrimaryNavItem icon={<Person/>} label="Users"/>
            </PrimaryNavItemsGroup>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Toggle primary navigation' }));
    },
} satisfies Story;

export const FullNavigation = {
    args: {
        headerLogo: <img alt="Placeholder logo" height="30" src={placeholder}/>,
        headerCaption: 'development',
        modeIcon: <Star/>,
        top: (
            <>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Feather/>} label="NavItem not selected"/>
                    <PrimaryNavItem isSelected icon={<Apps/>} label="NavItem selected"/>
                </PrimaryNavItemsGroup>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Feather/>} label="Very very long long name with many characters"/>
                    <PrimaryNavItem icon={<Person/>} label="My profile" subtitle="username as a subtitle"/>
                    <PrimaryNavItem
                        button={(
                            <Button
                                isReversed
                                icon={<Power/>}
                                label="Sign Out"
                                variant="ghost"
                                onClick={fn()}
                            />
                        )}
                        icon={<Person/>}
                        label="Very very long long long long label"
                        subtitle="username as a subtitle username as a subtitle username as a subtitle username as a subtitle"
                    />
                    <PrimaryNavItem badge={<Badge label="3"/>} icon={<Workflow/>} label="With badge"/>
                    <PrimaryNavItem badge={<Badge label="333"/>} icon={<Person/>} label="With badge"/>
                </PrimaryNavItemsGroup>
                <PrimaryNavItemsGroup isDisplayedWhenCollapsed={false}>
                    <PrimaryNavItem label="Jahia Link" url="https://jahia.com"/>
                </PrimaryNavItemsGroup>
            </>
        ),
        bottom: (
            <>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Profile/>} label="Another bottom item"/>
                </PrimaryNavItemsGroup>
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem icon={<Setting/>} label="Bottom item"/>
                </PrimaryNavItemsGroup>
            </>
        ),
    },
} satisfies Story;

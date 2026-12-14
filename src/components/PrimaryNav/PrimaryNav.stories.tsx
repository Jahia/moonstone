import { userEvent, within } from 'storybook/test';

import { PrimaryNav } from './index';
import markdownNotes from './PrimaryNav.md?raw';
import placeholder from '~/__storybook__/assets/img-placeholder.jpg';
import {
    PrimaryNavItem,
    PrimaryNavItemsGroup,
} from '~/components';
import {
    Dashboard,
    Love,
    Person,
    Profile,
    Setting,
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
                <PrimaryNavItem label="Dashboard"/>
                <PrimaryNavItem label="Users"/>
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
                <PrimaryNavItem label="Dashboard"/>
                <PrimaryNavItem label="Users"/>
            </PrimaryNavItemsGroup>
        ),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Toggle primary navigation' }));
    },
} satisfies Story;

import { PrimaryNavItem } from './index';
import markdownNotes from './PrimaryNavItem.md?raw';
import {
    Badge,
    Button,
    PrimaryNav,
    PrimaryNavItemsGroup,
} from '~/components';
import { Dashboard, Love, Power } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/PrimaryNavItem',
    component: PrimaryNavItem,
    tags: ['interactive'],

    parameters: {
        componentSubtitle: 'One entry of the primary navigation.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof PrimaryNavItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { label: 'Dashboard', icon: <Dashboard/> },
    render: args => (
        <PrimaryNav
            top={(
                <PrimaryNavItemsGroup>
                    <PrimaryNavItem {...args}/>
                </PrimaryNavItemsGroup>
            )}
        />
    ),
} satisfies Story;

export const Overview = {
    args: {
        label: 'Dashboard',
        icon: <Love/>,
        subtitle: 'username as a subtitle',
        button: (
            <Button
                isReversed
                icon={<Power/>}
                label="Sign Out"
                variant="ghost"
                onClick={() => null}
            />
        ),
        badge: <Badge label="9"/>,
    },
    render: args => (
        <section className="storyGrid">
            <PrimaryNav
                top={(
                    <PrimaryNavItemsGroup>
                        <PrimaryNavItem {...args} data-state="default" label="Default"/>
                        <PrimaryNavItem {...args} data-state="hover" label="Hover"/>
                        <PrimaryNavItem {...args} data-state="active" label="Active"/>
                        <PrimaryNavItem {...args} data-state="focus-visible" label="Focus"/>
                    </PrimaryNavItemsGroup>
                )}
            />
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

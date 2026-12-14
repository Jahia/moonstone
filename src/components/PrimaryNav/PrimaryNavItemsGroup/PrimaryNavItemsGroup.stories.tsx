import { PrimaryNavItemsGroup } from './index';
import markdownNotes from './PrimaryNavItemsGroup.md?raw';
import { PrimaryNav } from '~/components/PrimaryNav';
import { PrimaryNavItem } from '~/components/PrimaryNav/PrimaryNavItem';
import { Dashboard, Edit, Person, Setting } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/PrimaryNavItemsGroup',
    component: PrimaryNavItemsGroup,
    parameters: {
        componentSubtitle: 'Related PrimaryNav entries.',
        docs: { description: { component: markdownNotes } },
        layout: 'fullscreen',
    },
} satisfies Meta<typeof PrimaryNavItemsGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: (
            <>
                <PrimaryNavItem icon={<Dashboard/>} label="Dashboard"/>
                <PrimaryNavItem icon={<Person/>} label="Users"/>
                <PrimaryNavItem icon={<Setting/>} label="Settings"/>
            </>
        ),
    },
    render: args => <PrimaryNav top={<PrimaryNavItemsGroup {...args}/>}/>,
} satisfies Story;

export const CollapsedGroup = {
    args: {
        isDisplayedWhenCollapsed: false,
        children: (
            <>
                <PrimaryNavItem icon={<Edit/>} label="Hidden when collapsed"/>
                <PrimaryNavItem icon={<Edit/>} label="Hidden when collapsed too"/>
            </>
        ),
    },
    render: args => <PrimaryNav top={<PrimaryNavItemsGroup {...args}/>}/>,
} satisfies Story;

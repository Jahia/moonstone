import markdownNotes from './Chip.md?raw';
import { chipColors } from './Chip.types';
import { Chip } from './index';
import { Build, Cloud, CloudCheck, Delete, Edit, File, Lock, Love, NoCloud, Subdirectory, Warning } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Chip',
    component: Chip,
    tags: ['updated'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'A static label for an item\'s status or type.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Chip>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Published',
    },
} satisfies Story;

export const OverviewDefault = {
    args: { label: 'Published', icon: <Love/> },
    render: args => (
        <>
            {chipColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Chip {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const OverviewBright = {
    args: { label: 'Published', icon: <Love/>, variant: 'bright' },
    render: args => (
        <>
            {chipColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Chip {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const IconOnly = {
    args: {
        'icon': <Cloud/>,
        'role': 'img',
        'aria-label': 'Published',
    },
} satisfies Story;

export const StatusExample = {
    render: args => (
        <section className="storyColumn">
            <Chip {...args} color="danger" icon={<Delete/>} label="Marked for deletion"/>
            <Chip {...args} color="warning" icon={<Warning/>} label="Warning"/>
            <Chip {...args} color="warning" icon={<Warning/>} label="Auto-publish"/>
            <Chip {...args} color="warning" icon={<Lock/>} label="Locked"/>
            <Chip {...args} color="warning" icon={<Build/>} label="Work in progress"/>
            <Chip {...args} color="success" icon={<CloudCheck/>} label="Published"/>
            <Chip {...args} color="accent" icon={<Subdirectory/>} label="3 items"/>
            <Chip {...args} color="accent" icon={<File/>} label="Modified"/>
            <Chip {...args} color="accent" icon={<Edit/>} label="Unsaved changed"/>
            <Chip {...args} icon={<NoCloud/>} label="Never published"/>
            <Chip {...args} icon={<NoCloud/>} label="Unpublished"/>
        </section>
    ),
} satisfies Story;

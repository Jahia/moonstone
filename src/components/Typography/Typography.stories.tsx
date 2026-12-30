import { Typography } from './index';
import markdownNotes from './Typography.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Typography',
    component: Typography,
    parameters: {
        componentSubtitle: 'Any text you render.',
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Typography>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { children: 'Recent activity' },
} satisfies Story;

export const OverviewTitle = {
    args: { children: 'Recent activity', variant: 'title' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewHeading = {
    args: { children: 'Recent activity', variant: 'heading' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewSubheading = {
    args: { children: 'Recent activity', variant: 'subheading' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewBody = {
    args: { children: 'Recent activity' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewCaption = {
    args: { children: 'Recent activity', variant: 'caption' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewButton = {
    args: { children: 'Recent activity', variant: 'button' },
    render: args => (
        <section className="storyGrid">
            <Typography {...args}/>
        </section>
    ),
} satisfies Story;

export const Links = {
    // .storyWrapper has a min-width of 600 px
    parameters: { visual: { width: 700 } },
    args: { component: 'a', href: '#links' },
    render: args => (
        <section className="storyWrapper">
            <Typography {...args}>This text is a link</Typography>
        </section>
    ),
} satisfies Story;

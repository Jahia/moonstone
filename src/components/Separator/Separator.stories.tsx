import { Separator } from './index';
import markdownNotes from './Separator.md?raw';
import { separatorSizes } from './Separator.types';
import { Typography } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Separator',
    component: Separator,
    parameters: {
        layout: 'centered',
        componentSubtitle: 'Visually divides sections of content.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Separator>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {},
} satisfies Story;

export const OverviewHorizontal = {
    args: {},
    render: args => (
        <section className="storyGrid">
            <Separator {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewVertical = {
    args: { variant: 'vertical' },
    render: args => (
        <section className="storyGrid">
            <Separator {...args}/>
        </section>
    ),
} satisfies Story;

export const Sizes = {
    args: {},
    render: args => (
        <section className="storyGrid">
            {separatorSizes.map(size => <div className="storyGridItem" key={size}><Separator {...args} size={size}/></div>)}
        </section>
    ),
} satisfies Story;

export const Horizontal = {
    render: args => (
        <>
            <Typography variant="heading">Content before a separator</Typography>
            <Separator {...args}/>
            <Typography variant="heading">Content after a separator</Typography>
        </>
    ),

    args: {
        spacing: 'medium',
    },
} satisfies Story;

export const Vertical = {
    // .storyItem has a min-width of 500 px
    parameters: { visual: { width: 600 } },
    render: args => (
        <div className="storyItem">
            <Typography variant="heading">Before</Typography>

            <Separator {...args}/>
            <Typography variant="heading">After</Typography>
        </div>
    ),

    args: {
        variant: 'vertical',
        spacing: 'medium',
    },
} satisfies Story;

export const Invisible = {
    // .storyItem has a min-width of 500 px
    parameters: { visual: { width: 600 } },
    render: args => (
        <section className="storyColumn">
            <div className="storyItem">
                <Typography variant="heading">Before</Typography>
                <Separator variant="vertical" {...args}/>
                <Typography variant="heading">After</Typography>
            </div>
            <div className="storyItem">
                <Typography variant="heading">Before</Typography>
                <Separator variant="vertical" {...args}/>
            </div>
            <div className="storyItem">
                <Separator variant="vertical" {...args}/>
                <Typography variant="heading">After</Typography>
            </div>
            <div className="storyItem">
                <Separator variant="vertical" {...args}/>
            </div>
        </section>
    ),

    args: {
        variant: 'vertical',
        spacing: 'big',
        invisible: 'lastChild',
    },
} satisfies Story;

import markdownNotes from './Banner.md?raw';
import { Banner } from '~/components';
import { RichText } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Banner',
    component: Banner,
    tags: ['new'],

    parameters: {
        componentSubtitle: 'A status message that stays visible until the user acts.',
        docs: { description: { component: markdownNotes } },
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof Banner>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        title: 'Form errors',
        children: 'Fix the highlighted fields before saving.',
    },
} satisfies Story;

export const OverviewNeutral = {
    args: {
        title: 'Form errors',
        children: 'Fix the highlighted fields before saving.',
    },
    render: args => (
        <section className="storyGrid">
            <Banner {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewInfo = {
    args: {
        title: 'Form errors',
        children: 'Fix the highlighted fields before saving.',
        variant: 'info',
    },
    render: args => (
        <section className="storyGrid">
            <Banner {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewWarning = {
    args: {
        title: 'Form errors',
        children: 'Fix the highlighted fields before saving.',
        variant: 'warning',
    },
    render: args => (
        <section className="storyGrid">
            <Banner {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewDanger = {
    args: {
        title: 'Form errors',
        children: 'Fix the highlighted fields before saving.',
        variant: 'danger',
    },
    render: args => (
        <section className="storyGrid">
            <Banner {...args}/>
        </section>
    ),
} satisfies Story;

export const WithLongContent = {
    args: {
        title: 'Form errors',
        iconStart: <RichText/>,
        children: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi ultricies tortor ac nisl porttitor, sed porta risus vulputate. Nullam luctus in lacus ultrices faucibus. Aliquam vehicula, risus eget finibus consectetur, arcu ante dapibus massa, finibus venenatis mauris ante eu libero. Mauris eleifend et diam ac laoreet. Nullam quis interdum odio. Donec accumsan porta est in accumsan. Maecenas dolor magna, auctor eget ultricies ut, cursus at lacus. Quisque sagittis metus ac sodales sollicitudin. Etiam et leo a mauris malesuada hendrerit ac eu lacus. Phasellus gravida hendrerit lacinia. Pellentesque velit justo, auctor in ligula et, mattis convallis odio. Nam pulvinar tellus eu luctus pretium.',
    },
} satisfies Story;

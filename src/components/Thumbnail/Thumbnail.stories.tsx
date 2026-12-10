import { Thumbnail } from './Thumbnail';
import markdownNotes from './Thumbnail.md?raw';
import { thumbnailSizes } from './Thumbnail.types';
import imgVertical from '~/__storybook__/assets/img-vertical.webp';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Thumbnail',
    component: Thumbnail,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'Displays a small visual preview of a resource.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
    },
    argTypes: {
        size: {
            control: 'select',
            options: ['default', 'small'],
        },
        variant: {
            control: 'select',
            options: ['preview', 'icon'],
        },
    },
} satisfies Meta<typeof Thumbnail>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        src: imgVertical,
        alt: 'Image description',
    },
} satisfies Story;

export const OverviewPreview = {
    args: {
        src: imgVertical,
        alt: 'Image description',
    },
    render: args => (
        <section className="storyGrid">
            <Thumbnail {...args}/>
        </section>
    ),
} satisfies Story;

export const OverviewIcon = {
    args: {
        src: imgVertical,
        alt: 'Image description',
        variant: 'icon',
    },
    render: args => (
        <section className="storyGrid">
            <Thumbnail {...args}/>
        </section>
    ),
} satisfies Story;

export const Sizes = {
    args: {
        src: imgVertical,
        alt: 'Image description',
    },
    render: args => (
        <section className="storyGrid">
            {thumbnailSizes.map(size => <Thumbnail key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const WithReactElement = {
    args: {
        src: <Love color="gray" size="big"/>,
    },
} satisfies Story;

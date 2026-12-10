import { ListItem } from './index';
import markdownNotes from './ListItem.md?raw';
import imgHorizontalSmall from '~/__storybook__/assets/img-horizontal-small.webp';
import imgHorizontal from '~/__storybook__/assets/img-horizontal.webp';
import imgSquareSmall from '~/__storybook__/assets/img-square-small.webp';
import imgSquare from '~/__storybook__/assets/img-square.webp';
import imgVerticalSmall from '~/__storybook__/assets/img-vertical-small.webp';
import imgVertical from '~/__storybook__/assets/img-vertical.webp';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ListItem',
    component: ListItem,
    tags: ['internal', '!manifest'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'A single row to build lists and menus from.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ListItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { label: 'Settings' },
    render: args => (
        <ul>
            <ListItem {...args}/>
        </ul>
    ),
} satisfies Story;

export const Overview = {
    args: {
        label: 'Settings',
        iconStart: <Love/>,
        iconEnd: <Love/>,
        image: <img alt="vertical big placeholder" src={imgVertical}/>,
    },
    render: args => (
        <section className="storyGrid">
            <ul>
                <ListItem {...args}/>
            </ul>
        </section>
    ),
} satisfies Story;

export const WithBigImage = {
    render: args => (
        <ul>
            <ListItem
                image={<img alt="vertical big placeholder" src={imgVertical}/>}
                {...args}
            />
            <ListItem
                image={<img alt="horizontal big placeholder" src={imgHorizontal}/>}
                {...args}
            />
            <ListItem
                image={<img alt="square big placeholder" src={imgSquare}/>}
                {...args}
            />
        </ul>
    ),

    args: {
        label: 'ListItem label',
        imageSize: 'big',
    },
} satisfies Story;

export const WithSmallImage = {
    render: args => (
        <ul>
            <ListItem
                image={<img alt="vertical small placeholder" src={imgVerticalSmall}/>}
                {...args}
            />
            <ListItem
                image={<img alt="horizontal small placeholder" src={imgHorizontalSmall}/>}
                {...args}
            />
            <ListItem
                image={<img alt="square small placeholder" src={imgSquareSmall}/>}
                {...args}
            />
        </ul>
    ),

    args: {
        label: 'ListItem label',
    },
} satisfies Story;

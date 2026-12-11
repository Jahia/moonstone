import markdownNotes from './IconTextIcon.md?raw';
import { IconTextIcon } from './index';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/IconTextIcon',
    component: IconTextIcon,
    parameters: {
        layout: 'centered',
        componentSubtitle: 'Keeps short text and its icons aligned on one line.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof IconTextIcon>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    name: 'Icon + Text + Icon',

    args: {
        children: 'content item',
    },
} satisfies Story;

export const Overview = {
    args: {
        children: 'content item',
        iconStart: <Love/>,
        iconEnd: <Love/>,
    },
    render: args => (
        <section className="storyGrid">
            <IconTextIcon {...args}/>
        </section>
    ),
} satisfies Story;

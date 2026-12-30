import markdownNotes from './Badge.md?raw';
import { badgeColors } from './Badge.types';
import { Badge } from './index';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Badge',
    component: Badge,
    parameters: {
        componentSubtitle: 'A count shown on another element.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
    },
} satisfies Meta<typeof Badge>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: '12',
    },
} satisfies Story;

export const Overview = {
    args: {
        label: '12',
    },
    render: args => (
        <>
            {badgeColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Badge {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

import { SecondaryNav, SecondaryNavHeader } from '../index';
import markdownNotes from './SecondaryNavHeader.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/SecondaryNavHeader',
    component: SecondaryNavHeader,
    tags: ['test-dark-theme'],
    parameters: {
        componentSubtitle: 'The title of a SecondaryNav.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof SecondaryNavHeader>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { children: 'Content' },
    render: args => (
        <SecondaryNav aria-label="Site content" header={<SecondaryNavHeader {...args}/>}>
            Navigation
        </SecondaryNav>
    ),
} satisfies Story;

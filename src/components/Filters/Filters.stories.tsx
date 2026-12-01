import { useState } from 'react';
import { within } from 'storybook/test';

import markdownNotes from './Filters.md?raw';
import { Filters, Input } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Filters> = {
    title: 'Components/Filters',
    component: Filters,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'The filters of a set of items, as chips.',
        docs: { description: { component: markdownNotes } },
    },
};
export default meta;

type Story = StoryObj<typeof Filters>;

const PathFilter = ({ initialPath = '', ...args }: Partial<React.ComponentProps<typeof Filters>> & { initialPath?: string }) => {
    const [path, setPath] = useState(initialPath);
    return (
        <Filters
            {...args}
            filters={[{
                key: 'path',
                label: 'Path',
                valueLabel: path,
                onClear: () => setPath(''),
                content: <Input aria-label="Path" value={path} onChange={e => setPath(e.target.value)} onClear={() => setPath('')}/>,
            }]}
        />
    );
};

export const Playground: Story = {
    render: args => <PathFilter {...args}/>,
    // The empty chip takes the focus, so that the visual test captures its look and the focus ring in one screenshot
    play: async ({ canvasElement }) => {
        within(canvasElement).getByRole('button', { name: 'Path' }).focus({ focusVisible: true } as FocusOptions);
    },
};

export const WithAValue: Story = {
    render: args => <PathFilter {...args} initialPath="/sites/digitall/home/a-very-long-path/that-ends/with-an-ellipsis-on-the-chip"/>,
};

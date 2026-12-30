import markdownNotes from './CollectionBar.md?raw';
import { CollectionBar } from './index';
import { Button, SearchInput } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/CollectionBar',
    component: CollectionBar,
    tags: ['beta'],
    parameters: {
        componentSubtitle: 'The controls that change the items shown below.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof CollectionBar>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    // The two sides are wider than the 414 px of the tester iframe
    parameters: { visual: { width: 800 } },
    args: {
        'aria-label': 'User filters',
        'start': <Button label="Status" variant="outlined"/>,
        'end': (
            <>
                <div style={{ width: 240 }}>
                    <SearchInput aria-label="Search the users" variant="outlined"/>
                </div>
                <Button label="Columns" variant="outlined"/>
            </>
        ),
    },
} satisfies Story;

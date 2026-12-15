import { useState } from 'react';
import { fn, screen, userEvent, within } from 'storybook/test';

import { Popover } from './index';
import markdownNotes from './Popover.md?raw';
import { Button, Typography } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Popover',
    component: Popover,
    tags: ['internal', '!manifest', 'overlay'],
    parameters: {
        componentSubtitle: 'A popup below a control of the library.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Popover>;
export default meta;

type Story = StoryObj<typeof meta>;

// An overlay that opens through a prop: the story holds it in a state, and its trigger sets it and gives the anchor
export const Default = {
    args: { title: 'Title', anchor: document.body, children: <Typography>Content</Typography>, onClose: fn() },
    render: (args) => {
        const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
        const [isOpen, setIsOpen] = useState(false);
        return (
            <>
                <Button label="Open popover" ref={setAnchor} onClick={() => setIsOpen(!isOpen)}/>
                {isOpen && anchor && (
                    <Popover {...args} anchor={anchor} onClose={() => setIsOpen(false)}/>
                )}
            </>
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Open popover' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

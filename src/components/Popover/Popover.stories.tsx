import { useState } from 'react';
import { fn, screen, userEvent, within } from 'storybook/test';

import { Popover } from './index';
import markdownNotes from './Popover.md?raw';
import { Button, Input } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Popover',
    component: Popover,
    tags: ['internal', '!manifest', 'overlay'],
    parameters: {
        componentSubtitle: 'A popup of form controls below the control that opens it.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Popover>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        anchorEl: document.body,
        title: 'Title',
        children: <Input aria-label="Label"/>,
        onClose: fn(),
    },
    render: (args) => {
        const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
        return (
            <>
                <Button
                    aria-expanded={anchorEl !== null}
                    aria-haspopup="dialog"
                    label="Open popover"
                    onClick={e => setAnchorEl(anchorEl ? null : e.currentTarget as HTMLElement)}
                />
                {anchorEl && <Popover {...args} anchorEl={anchorEl} onClose={() => setAnchorEl(null)}/>}
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open popover' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

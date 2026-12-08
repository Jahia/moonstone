import { useId, useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import { Drawer } from './Drawer';
import markdownNotes from './Drawer.md?raw';
import { Button, Typography } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Drawer',
    component: Drawer,
    tags: ['beta', 'overlay'],
    parameters: {
        layout: 'fullscreen',
        componentSubtitle: 'Supplementary content beside the page.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Drawer>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Toggle drawer' }));
        await screen.findByRole('complementary', { name: 'Drawer title' });
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        const titleId = useId();
        return (
            <div style={{ display: 'flex', minHeight: '320px', overflow: 'hidden' }}>
                <div style={{ flex: 1, padding: 'var(--moon-spacing-medium)' }}>
                    <Button label="Toggle drawer" onClick={() => setOpen(!open)}/>
                </div>
                <Drawer
                    aria-labelledby={titleId}
                    {...args}
                    isOpen={open}
                    style={{ width: '320px' }}
                    onOpenChange={setOpen}
                >
                    <Typography component="h2" id={titleId} variant="heading" weight="bold">
                        Drawer title
                    </Typography>
                    <Typography>
                        This is the drawer content. You can put anything here.
                    </Typography>
                    <div style={{ marginTop: 'var(--moon-spacing-medium)' }}>
                        <Button label="Close" onClick={() => setOpen(false)}/>
                    </div>
                </Drawer>
            </div>
        );
    },
};

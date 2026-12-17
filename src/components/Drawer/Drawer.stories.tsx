import { fn } from 'storybook/test';

import { Drawer } from './Drawer';
import markdownNotes from './Drawer.md?raw';
import { Button, Typography } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Drawer',
    component: Drawer,
    tags: ['beta'],
    parameters: {
        layout: 'fullscreen',
        componentSubtitle: 'Supplementary content beside the page.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Drawer>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'isOpen': true,
        'aria-label': 'Page details',
        'onOpenChange': fn(),
        'children': (
            <>
                <Button label="Close"/>
                <Typography>
                    This is the drawer content. You can put anything here.
                </Typography>
            </>
        ),
    },
} satisfies Story;

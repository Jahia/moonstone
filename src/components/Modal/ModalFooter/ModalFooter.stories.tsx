import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ModalFooter.md?raw';
import { Button, Modal, ModalFooter, ModalHeader } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/ModalFooter',
    component: ModalFooter,
    tags: ['beta'],
    parameters: {
        // The modal is wider than the 414 px of the tester iframe
        visual: { width: 700 },
        layout: 'centered',
        componentSubtitle: 'The actions of a Modal.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ModalFooter>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { children: <Button label="Cancel"/> },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal isOpen={open} aria-labelledby="delete-project-title" onOpenChange={setOpen}>
                    <>
                        <ModalHeader id="delete-project-title" title="Delete project"/>
                        <ModalFooter {...args}/>
                    </>
                </Modal>
            </>
        );
    },
    // Opens the modal so that the visual test captures it, not only the button
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

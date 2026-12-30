import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ModalBody.md?raw';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/ModalBody',
    component: ModalBody,
    tags: ['beta'],
    parameters: {
        // The modal is wider than the 414 px of the tester iframe
        visual: { width: 700 },
        layout: 'centered',
        componentSubtitle: 'The content of a Modal.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ModalBody>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { children: 'This project and its content will be deleted.' },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal isOpen={open} aria-labelledby="delete-project-title" onOpenChange={setOpen}>
                    <>
                        <ModalHeader id="delete-project-title" title="Delete project"/>
                        <ModalBody {...args}/>
                        <ModalFooter>
                            <Button label="Cancel" onClick={() => setOpen(false)}/>
                        </ModalFooter>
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

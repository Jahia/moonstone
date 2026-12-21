import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import markdownNotes from './ModalHeader.md?raw';
import { Button, Modal, ModalFooter, ModalHeader } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ModalHeader',
    component: ModalHeader,
    tags: ['beta'],
    parameters: {
        // The modal is wider than the 414 px of the tester iframe
        visual: { width: 700 },
        layout: 'centered',
        componentSubtitle: 'The title of a Modal.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ModalHeader>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { title: 'Rename content' },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal isOpen={open} onOpenChange={setOpen}>
                    <ModalHeader {...args}/>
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

export const Overview = {
    args: { title: 'Rename content' },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal isOpen={open} onOpenChange={setOpen}>
                    <>
                        <section className="storyGrid">
                            <ModalHeader {...args}/>
                        </section>
                        <ModalFooter>
                            <Button label="Cancel" onClick={() => setOpen(false)}/>
                        </ModalFooter>
                    </>
                </Modal>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';

import { Fieldset } from '../Fieldset';
import markdownNotes from './Modal.md?raw';
import { Button, Chip, Dropdown, Field, FieldSelector, Input, Modal, Typography } from '~/components';
import { ModalBody, ModalFooter, ModalHeader } from '~/components';
import { dropdownData } from '~/data';
import { Add, Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Modal',
    component: Modal,
    subcomponents: { ModalHeader, ModalBody, ModalFooter },
    tags: ['beta', 'overlay'],

    parameters: {
        // The modal is wider than the 414 px of the tester iframe
        visual: { width: 700 },
        layout: 'centered',
        componentSubtitle: 'A dialog above the page that interrupts the current flow.',
        docs: { description: { component: markdownNotes } },
        // Overrides onOpenChange
        // actions: {argTypesRegex: '^on.*'}
    },
} satisfies Meta<typeof Modal>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        isOpen: false,
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const SizeSmall = {
    args: {
        isOpen: false,
        size: 'small',
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const SizeLarge = {
    args: {
        isOpen: false,
        size: 'large',
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const SizeFull = {
    args: {
        isOpen: false,
        size: 'full',
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}/>
            </>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const Playground = {
    args: {
        isOpen: false,
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <div style={{ maxWidth: '100vw' }}>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}>
                    <>
                        <ModalHeader title="Modal Title"/>
                        <ModalBody>
                            <Typography>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce sed elit et nibh rhoncus tincidunt id vel orci. Quisque vehicula eleifend odio, vitae dapibus eros volutpat vel. Quisque tortor ipsum, blandit porta ipsum quis, imperdiet lobortis purus. Cras euismod tempus lectus. Etiam fringilla ut orci ac ultricies. Donec eget finibus erat. Quisque posuere elit massa, eget posuere neque euismod sit amet. Duis orci tortor, rhoncus a risus eget, accumsan suscipit mauris.
                                Suspendisse metus quam, suscipit eu suscipit vitae, vehicula non dolor. Vestibulum tincidunt nec dolor non viverra. Nunc pharetra elit vel dolor interdum, ut venenatis risus dignissim. Quisque in facilisis sem. Nulla egestas, risus nec vehicula tincidunt, nisi magna iaculis turpis, ut commodo sem ipsum eu dui. Nulla varius, magna et suscipit porta, mauris erat blandit magna, ut condimentum ante mi in erat. Sed auctor libero sit amet hendrerit fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Cras placerat sapien ut porta convallis. Aliquam semper fringilla magna. Maecenas tincidunt ultricies ante. In ultricies augue non pharetra suscipit. Donec ante dolor, pulvinar vitae rutrum vitae, porttitor vel nulla. Praesent et massa lectus. Nulla gravida turpis metus, vestibulum aliquam leo mollis id.
                                Nulla ullamcorper pretium est, ac tempor ante. Donec molestie posuere metus id feugiat. Quisque auctor, lectus at luctus pharetra, felis orci pulvinar ante, eget venenatis lacus neque a quam. Maecenas tortor massa, placerat a feugiat id, porttitor sit amet lorem. Nunc lacinia ante sed diam aliquet, vel vehicula magna tincidunt. Nulla quam risus, placerat semper erat nec, semper dictum sapien. Suspendisse est erat, tincidunt vitae dictum eu, auctor quis sem. Ut venenatis egestas nisl, quis consectetur erat consectetur et.
                            </Typography>
                        </ModalBody>
                        <ModalFooter>
                            <Typography>Modal footer</Typography>
                            <Button label="Close" onClick={() => setOpen(false)}/>
                        </ModalFooter>
                    </>
                </Modal>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const ModalInModal = {
    args: {
        isOpen: false,
        children: (
            <>
                <ModalHeader title="Rename content"/>
                <ModalFooter>
                    <Button label="Cancel"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        const [open2, setOpen2] = useState(false);
        return (
            <div style={{ maxWidth: '100vw' }}>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}>
                    <>
                        <ModalHeader title="Modal Title"/>
                        <ModalBody>
                            <Button label="Open modal" onClick={() => setOpen2(true)}/>
                            <Modal {...args} isOpen={open2} onOpenChange={setOpen2}>
                                <>
                                    <ModalHeader title="Modal Title"/>
                                    <ModalBody>
                                        <Typography>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce sed elit et nibh rhoncus tincidunt id vel orci. Quisque vehicula eleifend odio, vitae dapibus eros volutpat vel. Quisque tortor ipsum, blandit porta ipsum quis, imperdiet lobortis purus. Cras euismod tempus lectus. Etiam fringilla ut orci ac ultricies. Donec eget finibus erat. Quisque posuere elit massa, eget posuere neque euismod sit amet. Duis orci tortor, rhoncus a risus eget, accumsan suscipit mauris.
                                            Suspendisse metus quam, suscipit eu suscipit vitae, vehicula non dolor. Vestibulum tincidunt nec dolor non viverra. Nunc pharetra elit vel dolor interdum, ut venenatis risus dignissim. Quisque in facilisis sem. Nulla egestas, risus nec vehicula tincidunt, nisi magna iaculis turpis, ut commodo sem ipsum eu dui. Nulla varius, magna et suscipit porta, mauris erat blandit magna, ut condimentum ante mi in erat. Sed auctor libero sit amet hendrerit fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Cras placerat sapien ut porta convallis. Aliquam semper fringilla magna. Maecenas tincidunt ultricies ante. In ultricies augue non pharetra suscipit. Donec ante dolor, pulvinar vitae rutrum vitae, porttitor vel nulla. Praesent et massa lectus. Nulla gravida turpis metus, vestibulum aliquam leo mollis id.
                                            Nulla ullamcorper pretium est, ac tempor ante. Donec molestie posuere metus id feugiat. Quisque auctor, lectus at luctus pharetra, felis orci pulvinar ante, eget venenatis lacus neque a quam. Maecenas tortor massa, placerat a feugiat id, porttitor sit amet lorem. Nunc lacinia ante sed diam aliquet, vel vehicula magna tincidunt. Nulla quam risus, placerat semper erat nec, semper dictum sapien. Suspendisse est erat, tincidunt vitae dictum eu, auctor quis sem. Ut venenatis egestas nisl, quis consectetur erat consectetur et.
                                        </Typography>
                                    </ModalBody>
                                    <ModalFooter>
                                        <Typography>Modal footer</Typography>
                                        <Button label="Close" onClick={() => setOpen2(false)}/>
                                    </ModalFooter>
                                </>
                            </Modal>
                        </ModalBody>
                        <ModalFooter>
                            <Typography>Modal footer</Typography>
                            <Button label="Close" onClick={() => setOpen(false)}/>
                        </ModalFooter>
                    </>
                </Modal>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

export const Advanced = {
    args: {
        isOpen: false,
        size: 'large',
        children: (
            <>
                <ModalHeader title="Modal Title">Additional information</ModalHeader>
                <ModalBody>
                    <Fieldset id="modal-fieldset" label="Modal fieldset">
                        <Field
                            buttons={<><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>}
                            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
                            helper="information"
                            id="field-text"
                            label="Text field"
                        >
                            <FieldSelector buttons={<Button aria-label="More actions" icon={<MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                        </Field>
                        <Field
                            buttons={<Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>}
                            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
                            helper="information"
                            id="field-dropdown"
                            label="Dropdown field"
                        >
                            <FieldSelector
                                selector={(
                                    <Dropdown
                                        className="flexFluid"
                                        data={dropdownData}
                                        label="Input value"
                                        value=""
                                        variant="outlined"
                                    />
                                )}
                            />
                        </Field>
                    </Fieldset>
                </ModalBody>
                <ModalFooter>
                    <Typography variant="caption">Footer children 1</Typography>
                    <Button color="accent" label="Footer children 2"/>
                </ModalFooter>
            </>
        ),
    },
    render: (args) => {
        const [open, setOpen] = useState(false);
        return (
            <div style={{ maxWidth: '100vw' }}>
                <Button label="Open modal" onClick={() => setOpen(true)}/>
                <Modal {...args} isOpen={open} onOpenChange={setOpen}/>
            </div>
        );
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
        await screen.findByRole('dialog');
    },
} satisfies Story;

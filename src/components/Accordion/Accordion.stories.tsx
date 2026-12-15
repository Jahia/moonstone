import { useState } from 'react';

import markdownNotes from './Accordion.md?raw';
import { Accordion } from './index';
import { AccordionItem } from '~/components/Accordion/AccordionItem';
import { BarSquare, Bug, Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Accordion',
    component: Accordion,
    tags: ['test-dark-theme'],
    subcomponents: { AccordionItem },
    decorators: [
        StoryCmp => (
            <div
                style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}
            >
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        componentSubtitle: 'Collapsible sections, one open at a time.',
        docs: { description: { component: markdownNotes } },
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof Accordion>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: [
            <AccordionItem id="pages" key="pages" label="Pages">
                Your content
            </AccordionItem>,
            <AccordionItem id="media" key="media" label="Media">
                Your content
            </AccordionItem>,
        ],
    },
} satisfies Story;

export const Reversed = {
    args: {
        isReversed: true,
        children: [
            <AccordionItem id="pages" key="pages" label="Pages">
                Your content
            </AccordionItem>,
            <AccordionItem id="media" key="media" label="Media">
                Your content
            </AccordionItem>,
        ],
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        children: [
            <AccordionItem id="pages" key="pages" label="Pages">
                Your content
            </AccordionItem>,
            <AccordionItem id="media" key="media" label="Media">
                Your content
            </AccordionItem>,
        ],
    },
    render: (args) => {
        const [openedItem, setOpenedItem] = useState<string | null>(null);
        return <Accordion {...args} openedItem={openedItem} onSetOpenedItem={setOpenedItem}/>;
    },
} satisfies Story;

export const DefaultOpened = {
    args: {
        defaultOpenedItem: '02',
        children: [
            <AccordionItem
                icon={<Love size="big"/>}
                id="01"
                key="01"
                label="test 01"
            >
                Accordion Content 01
            </AccordionItem>,
            <AccordionItem
                icon={<Bug size="big"/>}
                id="02"
                key="02"
                label="test 02"
            >
                Accordion Content 02
            </AccordionItem>,
            <AccordionItem
                icon={<BarSquare size="big"/>}
                id="03"
                key="03"
                label="test 03 (with long content)"
            >
                Topgallant mutiny spike pressgang interloper transom loaded to the
                gunwalls hogshead smartly Letter of Marque. Arr belaying pin brigantine
                rigging warp gibbet maroon blow the man down scurvy fathom. Smartly fire
                in the hole aye warp sheet Pirate Round spanker squiffy line holystone.
                Grog blossom marooned hempen halter fire in the hole pressgang
                square-rigged chantey deadlights no prey, no pay brig. Sheet splice the
                main brace bounty jack brigantine hogshead scurvy Plate Fleet lass warp.
                Swab crack Jennys tea cup spike Privateer interloper boom Chain Shot
                Brethren of the Coast execution dock hang the jib. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho. Snow nipper skysail
                gally barkadeer red ensign heave down weigh anchor brig me. Smartly run a
                rig measured fer yer chains Brethren of the Coast marooned ye ballast
                mizzenmast Sail ho knave. Bucko gangway reef sails belay landlubber or
                just lubber poop deck draft interloper main sheet ho.
            </AccordionItem>,
        ],
    },
} satisfies Story;

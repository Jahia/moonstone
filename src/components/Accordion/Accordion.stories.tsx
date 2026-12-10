import { useState } from 'react';

import markdownNotes from './Accordion.md?raw';
import { Accordion } from './index';
import { AccordionItem } from '~/components/Accordion/AccordionItem';
import { BarSquare, Bug, Love } from '~/icons';

import type { AccordionProps } from './Accordion.types';
import type { Meta, StoryFn, StoryObj } from '@storybook/react-vite';

const accordionIds = ['01', '02', '03'];

export default {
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
} as Meta<typeof Accordion>;

const Template: StoryFn<AccordionProps> = args => (
    <Accordion {...args}>
        <AccordionItem
            icon={<Love size="big"/>}
            id={accordionIds[0]}
            label="test 01"
        >
            Accordion Content 01
        </AccordionItem>
        <AccordionItem
            icon={<Bug size="big"/>}
            id={accordionIds[1]}
            label="test 02"
        >
            Accordion Content 02
        </AccordionItem>
        <AccordionItem
            icon={<BarSquare size="big"/>}
            id={accordionIds[2]}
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
        </AccordionItem>
    </Accordion>
);

export const Default = {
    render: Template,
};

export const DefaultOpened = {
    render: Template,

    args: {
        defaultOpenedItem: accordionIds[1],
    },
};

export const Controlled: StoryFn<AccordionProps> = (args) => {
    const [stateOpenedItems, setStateOpenedItem] = useState(accordionIds[1]);

    const onSetOpenedItem = (id: string) => {
        setStateOpenedItem((prevState) => {
            return prevState === id ? null : id;
        });
    };

    return (
        <>
            <span>
                <button type="button" onClick={() => onSetOpenedItem('01')}>
                    Open First
                </button>
                <button type="button" onClick={() => onSetOpenedItem('02')}>
                    Open Second
                </button>
                <button type="button" onClick={() => onSetOpenedItem('03')}>
                    Open Third
                </button>
                <button type="button" onClick={() => onSetOpenedItem(null)}>
                    Close
                </button>
            </span>
            <Accordion
                {...args}
                openedItem={stateOpenedItems}
                onSetOpenedItem={onSetOpenedItem}
            >
                <AccordionItem
                    icon={<Love size="big"/>}
                    id={accordionIds[0]}
                    label="test 01"
                >
                    Accordion Content
                </AccordionItem>
                <AccordionItem
                    icon={<Bug size="big"/>}
                    id={accordionIds[1]}
                    label="test 02 is opened by default"
                >
                    Accordion Content
                </AccordionItem>
                <AccordionItem
                    icon={<BarSquare size="big"/>}
                    id={accordionIds[2]}
                    label="test 03 (with long content)"
                >
                    Accordion Content
                </AccordionItem>
            </Accordion>
        </>
    );
};

export const Reversed = {
    render: Template,

    args: {
        isReversed: true,
        defaultOpenedItem: accordionIds[1],
    },
};

export const States: StoryObj<AccordionProps> = {
    render: args => (
        <Accordion {...args}>
            <AccordionItem data-state="default" id="default" label="Default">Content</AccordionItem>
            <AccordionItem data-state="hover" id="hover" label="Hover">Content</AccordionItem>
            <AccordionItem data-state="active" id="active" label="Active">Content</AccordionItem>
            <AccordionItem data-state="focus-visible" id="focus-visible" label="Focus">Content</AccordionItem>
            <AccordionItem data-state="selected" id="selected" label="Selected">Content of the selected item</AccordionItem>
        </Accordion>
    ),

    args: {
        defaultOpenedItem: 'selected',
    },

    parameters: {
        pseudo: {
            // The data-state goes to the item, and the header button is found by its aria-controls
            hover: '[data-state="hover"] [aria-controls]',
            active: '[data-state="active"] [aria-controls]',
            focusVisible: '[data-state="focus-visible"] [aria-controls]',
        },
    },
};

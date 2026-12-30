import markdownNotes from './AccordionItem.md?raw';
import { AccordionItem } from './index';
import { Accordion } from '~/components/Accordion';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/AccordionItem',
    component: AccordionItem,
    tags: ['interactive', 'expandable'],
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
        componentSubtitle: 'One section of an Accordion.',
        docs: { description: { component: markdownNotes } },
        actions: { argTypesRegex: '^on.*' },
    },
    args: { children: 'Content here' },
} satisfies Meta<typeof AccordionItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { id: 'pages', label: 'Pages' },
    render: args => (
        <Accordion>
            <AccordionItem {...args}/>
        </Accordion>
    ),
} satisfies Story;

export const Overview = {
    args: { id: 'pages', label: 'Pages', icon: <Love/> },
    render: args => (
        <section className="storyGrid">
            <Accordion>
                <AccordionItem {...args} data-state="default" id="pages-default" label="Default"/>
                <AccordionItem {...args} data-state="hover" id="pages-hover" label="Hover"/>
                <AccordionItem {...args} data-state="active" id="pages-active" label="Active"/>
                <AccordionItem {...args} data-state="focus-visible" id="pages-focus-visible" label="Focus"/>
            </Accordion>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"] button',
            active: '[data-state="active"] button',
            focusVisible: '[data-state="focus-visible"] button',
        },
    },
} satisfies Story;

export const Expanded = {
    args: { id: 'pages', label: 'Pages' },
    render: args => (
        <Accordion defaultOpenedItem="pages">
            <AccordionItem {...args}/>
        </Accordion>
    ),
} satisfies Story;

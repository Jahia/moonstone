import { fn } from 'storybook/test';

import markdownNotes from './Field.md?raw';
import { FieldSelector } from './FieldSelector';
import { Field } from './index';
import { Button, Chip, Dropdown, Input, ListSelector } from '~/components';
import { dropdownData } from '~/data';
import { listSelectorData } from '~/data/listSelectorData';
import { layout } from '~/globals/css-utils.js';
import { Add, Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Field',
    component: Field,
    tags: ['beta'],

    parameters: {
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Turns a control into a labelled form field.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        buttons: {
            control: false,
        },
        chips: {
            control: false,
        },
        children: {
            control: false,
        },
    },
} satisfies Meta<typeof Field>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        id: 'page-title',
        label: 'Title',
        children: <FieldSelector selector={<Input/>}/>,
    },
} satisfies Story;

export const Overview = {
    args: {
        id: 'page-title',
        label: 'Title',
        children: <FieldSelector selector={<Input/>}/>,
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>,
        helper: 'information',
        errorMessage: 'There is an error.',
    },
    render: args => (
        <section className="storyGrid">
            <Field {...args}/>
        </section>
    ),
} satisfies Story;

export const WithDropdown = {
    args: {
        id: 'page-title',
        label: 'Title',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>,
        helper: 'information',
        children: (
            <FieldSelector
                selector={(
                    <Dropdown
                        className={`flexFluid ${layout.flexFluid}`}
                        data={dropdownData}
                        label="Input value"
                        value=""
                        variant="outlined"
                    />
                )}
            />
        ),
    },
} satisfies Story;

export const WithListSelector = {
    // The ListSelector is wider than the 414 px of the tester iframe
    parameters: { visual: { width: 560 } },
    args: {
        id: 'page-title',
        label: 'Title',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>,
        helper: 'information',
        children:
    <FieldSelector selector={<ListSelector label={{ addAllTitle: 'add', removeAllTitle: 'remove', selected: 'selected' }} options={listSelectorData} onChange={fn()}/>}/>,
    },
} satisfies Story;

export const Error = {
    args: {
        id: 'page-title',
        label: 'Title',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>,
        helper: 'information',
        children: <FieldSelector isDraggable buttons={<Button aria-label="More actions" icon={<MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>,
        hasError: true,
        errorMessage: 'There is an error.',
    },
} satisfies Story;

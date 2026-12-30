import { useState } from 'react';

import markdownNotes from './DynamicFieldset.md?raw';
import { DynamicFieldset } from './index';
import { Field, FieldSelector } from '~/components';
import { Button, Chip, Input } from '~/components';
import { Add, Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/DynamicFieldset',
    component: DynamicFieldset,
    tags: ['internal', '!manifest', 'interactive', 'expandable'],

    parameters: {
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Optional fields the user turns on with a switch.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        id: 'dynamic-fieldset',
        label: 'Dynamic fieldset',
        helper: 'dynamic fieldset information',
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        children: (
            <Field
                buttons={<><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>}
                chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
                helper="information"
                id="field"
                label="Field"
            >
                <FieldSelector selector={<Input placeholder="Input value" size="big"/>}/>
            </Field>
        ),
    },
    argTypes: {
        buttons: {
            control: false,
        },
        children: {
            control: false,
        },
    },
} satisfies Meta<typeof DynamicFieldset>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        id: 'fieldset',
        label: 'Label',
    },
} satisfies Story;

export const Overview = {
    args: {
        id: 'fieldset',
        label: 'Label',
        helper: 'dynamic fieldset information',
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        children: (
            <Field
                buttons={<><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>}
                chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
                helper="information"
                id="field"
                label="Field"
            >
                <FieldSelector selector={<Input placeholder="Input value" size="big"/>}/>
            </Field>
        ),
    },
    render: args => (
        <section className="storyGrid">
            <DynamicFieldset {...args} data-state="default" id="fieldset-default" label="Default"/>
            <DynamicFieldset {...args} data-state="hover" id="fieldset-hover" label="Hover"/>
            <DynamicFieldset {...args} data-state="active" id="fieldset-active" label="Active"/>
            <DynamicFieldset {...args} data-state="focus-visible" id="fieldset-focus-visible" label="Focus"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Expanded = {
    // The fields are wider than the 414 px of the tester iframe
    parameters: { visual: { width: 520 } },
    args: {
        id: 'fieldset',
        label: 'Label',
        defaultChecked: true,
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        id: 'fieldset',
        label: 'Label',
    },
    render: (args) => {
        const [checked, setChecked] = useState(false);
        return <DynamicFieldset {...args} checked={checked} onChange={event => setChecked(event.target.checked)}/>;
    },
} satisfies Story;

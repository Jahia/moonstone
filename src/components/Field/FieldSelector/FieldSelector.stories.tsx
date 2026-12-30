import markdownNotes from './FieldSelector.md?raw';
import { FieldSelector } from './index';
import { Button, Dropdown, Field, Input } from '~/components';
import { dropdownData } from '~/data';
import { Close, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/FieldSelector',
    component: FieldSelector,
    tags: ['beta'],

    parameters: {
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'One row of a Field, holding a single control.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {

        buttons: {
            control: false,
        },
        selector: {
            control: false,
        },
    },
} satisfies Meta<typeof FieldSelector>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        selector: <Input/>,
    },
    render: args => (
        <Field id="keyword" label="Keyword">
            <FieldSelector {...args}/>
        </Field>
    ),
} satisfies Story;

export const Overview = {
    args: {
        selector: <Input/>,
        buttons: <><Button aria-label="More actions" icon={<MoreVert/>}/><Button aria-label="Remove" icon={<Close/>}/></>,
    },
    render: args => (
        <Field id="keyword" label="Keyword">
            <FieldSelector {...args}/>
        </Field>
    ),
} satisfies Story;

export const WithDropdown = {
    args: {
        buttons: <><Button aria-label="More actions" icon={<MoreVert/>}/><Button aria-label="Remove" icon={<Close/>}/></>,
        selector: (
            <Dropdown
                data={dropdownData}
                label="Input value"
                size="medium"
                value=""
                variant="outlined"
            />
        ),
    },
} satisfies Story;

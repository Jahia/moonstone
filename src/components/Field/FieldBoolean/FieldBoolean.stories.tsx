import markdownNotes from './FieldBoolean.md?raw';
import { FieldBoolean } from './index';
import { Button, Chip } from '~/components';
import { Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/FieldBoolean',
    component: FieldBoolean,
    tags: ['beta', 'interactive'],

    parameters: {
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'A labelled checkbox for forms.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        buttons: {
            control: false,
        },
        chips: {
            control: false,
        },
    },
} satisfies Meta<typeof FieldBoolean>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        id: 'detect-coordinates',
        label: 'Detect latitude/longitude automatically on save',
    },
} satisfies Story;

export const Overview = {
    args: {
        id: 'detect-coordinates',
        label: 'Detect latitude/longitude automatically on save',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        helper: 'information',
        errorMessage: 'There is an error.',
    },
    render: args => (
        <section className="storyGrid">
            <FieldBoolean {...args} data-state="default" id="detect-coordinates-default" label="Default"/>
            <FieldBoolean {...args} data-state="hover" id="detect-coordinates-hover" label="Hover"/>
            <FieldBoolean {...args} data-state="active" id="detect-coordinates-active" label="Active"/>
            <FieldBoolean {...args} data-state="focus-visible" id="detect-coordinates-focus-visible" label="Focus"/>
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

export const Error = {
    args: {
        id: 'detect-coordinates',
        label: 'Title',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        helper: 'information',
        checkboxAttributes: {
            value: 'checkbox',
            className: 'test-class',
        },
        hasError: true,
        errorMessage: 'There is an error.',
    },
} satisfies Story;

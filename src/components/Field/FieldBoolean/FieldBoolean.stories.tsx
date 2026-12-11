import markdownNotes from './FieldBoolean.md?raw';
import { FieldBoolean } from './index';
import { Button, Chip } from '~/components';
import { Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof FieldBoolean> = {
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
};
export default meta;

type Story = StoryObj<typeof FieldBoolean>;

export const Default: Story = {
    args: {
        label: 'Title',
        chips: <><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>,
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        helper: 'information',
        checkboxAttributes: {
            value: 'checkbox',
            className: 'test-class',
        },
    },
};

export const Error: Story = {
    args: {
        ...Default.args,
        hasError: true,
        errorMessage: 'There is an error.',
    },
};

export const Helper: Story = {
    args: {
        ...Default.args,
        helper: <>This option is <strong>recommended</strong> for most <em>use cases</em>.</>,
    },
};

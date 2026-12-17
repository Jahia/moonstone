import { SecondaryNav, SecondaryNavHeader } from './index';
import markdownNotes from './SecondaryNav.md?raw';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/SecondaryNav',
    component: SecondaryNav,
    subcomponents: { SecondaryNavHeader },
    tags: ['interactive', 'expandable', 'test-dark-theme'],
    parameters: {
        componentSubtitle: 'The second-level navigation of an application section.',
        docs: { description: { component: markdownNotes } },
    },
    args: { children: 'My content here' },
} satisfies Meta<typeof SecondaryNav>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'aria-label': 'Administration',
        'header': <SecondaryNavHeader>Content</SecondaryNavHeader>,
    },
} satisfies Story;

export const Overview = {
    args: {
        'aria-label': 'Administration',
        'header': <SecondaryNavHeader>Content</SecondaryNavHeader>,
    },
    render: args => (
        <section className="storyGrid">
            <SecondaryNav {...args} data-state="default"/>
            <SecondaryNav {...args} data-state="hover"/>
            <SecondaryNav {...args} data-state="active"/>
            <SecondaryNav {...args} data-state="focus-visible"/>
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

export const Collapsed = {
    args: {
        'aria-label': 'Administration',
        'header': <SecondaryNavHeader>Content</SecondaryNavHeader>,
        'isDefaultVisible': false,
    },
} satisfies Story;

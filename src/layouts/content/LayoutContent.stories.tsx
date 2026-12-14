import markdownNotes from './LayoutContent.md?raw';
import { FakeContent } from '~/__storybook__/FakeComponents';
import { Header } from '~/components';
import { LayoutContent } from '~/layouts';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Layouts/LayoutContent',
    component: LayoutContent,
    parameters: {
        componentSubtitle: 'The main content area of a page.',
        docs: { description: { component: markdownNotes } },
    },
    decorators: [
        StoryCmp => (
            <div style={{ width: '100vw', height: '100vh', display: 'flex' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    argTypes: {
        header: {
            control: false,
        },
    },
} satisfies Meta<typeof LayoutContent>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        header: <Header title="Settings"/>,
        children: <FakeContent/>,
        i18n: { contentLabel: 'Settings' },
    },
} satisfies Story;

export const Overview = {
    args: {
        header: <Header title="Settings"/>,
        children: <FakeContent/>,
        i18n: { contentLabel: 'Settings' },
    },
    render: args => (
        <section className="storyGrid">
            <LayoutContent {...args}/>
        </section>
    ),
} satisfies Story;

export const Centered = {
    // The centered content is wider than the 414 px of the tester iframe
    parameters: { visual: { width: 600 } },
    args: {
        header: <Header title="Header"/>,
        children: <FakeContent/>,
        i18n: { contentLabel: 'Settings' },
        isCentered: true,
    },
} satisfies Story;

export const WithoutPadding = {
    args: {
        header: <Header title="Header"/>,
        children: <FakeContent/>,
        i18n: { contentLabel: 'Settings' },
        hasPadding: false,
    },
} satisfies Story;

export const Loading = {
    args: {
        header: <Header title="Header"/>,
        children: <FakeContent/>,
        i18n: { contentLabel: 'Settings' },
        isLoading: true,
    },
} satisfies Story;

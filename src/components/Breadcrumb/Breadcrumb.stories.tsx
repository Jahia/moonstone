import markdownNotes from './Breadcrumb.md?raw';
import { Breadcrumb, BreadcrumbItem } from '~/components';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Breadcrumb',
    component: Breadcrumb,
    subcomponents: { BreadcrumbItem },
    decorators: [
        StoryCmp => (
            <div style={{ display: 'flex', justifyContent: 'center', width: '50vw' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        componentSubtitle: 'The current page\'s path, with a link to each ancestor.',
        layout: 'centered',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Breadcrumb>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: [
            <BreadcrumbItem key="home" label="Home"/>,
            <BreadcrumbItem key="about-us" label="About us"/>,
        ],
    },
} satisfies Story;

export const Overview = {
    args: {
        children: [
            <BreadcrumbItem key="home" label="Home"/>,
            <BreadcrumbItem key="about-us" label="About us"/>,
        ],
    },
    render: args => (
        <section className="storyGrid">
            <Breadcrumb {...args}/>
        </section>
    ),
} satisfies Story;

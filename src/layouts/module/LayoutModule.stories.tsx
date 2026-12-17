import { LayoutModule } from './index';
import markdownNotes from './LayoutModule.md?raw';
import {
    FakeContent,
    FakeSecondaryNavigation,
} from '~/__storybook__/FakeComponents';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Layouts/LayoutModule',
    component: LayoutModule,
    parameters: {
        componentSubtitle: 'A module\'s screen, with its own navigation.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        navigation: {
            control: false,
        },
        content: {
            control: false,
        },
    },
} satisfies Meta<typeof LayoutModule>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        content: <FakeContent/>,
    },
} satisfies Story;

export const Overview = {
    args: {
        content: <FakeContent/>,
        navigation: <FakeSecondaryNavigation/>,
    },
    render: args => (
        <section className="storyGrid">
            <LayoutModule {...args}/>
        </section>
    ),
} satisfies Story;

export const Loading = {
    args: {
        content: <FakeContent/>,
        navigation: <FakeSecondaryNavigation/>,
        isLoading: true,
    },
} satisfies Story;

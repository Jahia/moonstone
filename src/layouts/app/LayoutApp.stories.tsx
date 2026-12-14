import { LayoutApp } from './index';
import markdownNotes from './LayoutApp.md?raw';
import {
    FakeContent,
    FakePrimaryNavigation,
} from '~/__storybook__/FakeComponents';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Layouts/LayoutApp',
    component: LayoutApp,
    parameters: {
        componentSubtitle: 'The root layout of an application screen.',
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
} satisfies Meta<typeof LayoutApp>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        content: <FakeContent/>,
    },
} satisfies Story;

export const Loading = {
    args: {
        content: <FakeContent/>,
        navigation: <FakePrimaryNavigation/>,
        isLoading: true,
    },
} satisfies Story;

export const WithNavigation = {
    args: {
        content: <FakeContent/>,
        navigation: <FakePrimaryNavigation/>,
    },
} satisfies Story;

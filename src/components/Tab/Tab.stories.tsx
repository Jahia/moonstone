import { fn } from 'storybook/test';

import { Tab } from './index';
import markdownNotes from './Tab.md?raw';
import { TabItem } from './TabItem';
import { Apps } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/Tab',
    component: Tab,
    subcomponents: { TabItem },

    parameters: {
        layout: 'centered',
        componentSubtitle: 'Views of the same content, shown one at a time.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Tab>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: [
            <TabItem
                isSelected
                aria-controls="panel-preview"
                id="tab-preview"
                key="tab-preview"
                label="Preview"
                onClick={fn()}
            />,
            <TabItem
                aria-controls="panel-details"
                id="tab-details"
                key="tab-details"
                label="Details"
                onClick={fn()}
            />,
        ],
    },
    render: args => (
        <>
            <Tab {...args}/>
            <div aria-labelledby="tab-preview" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
} satisfies Story;

export const _Tab = {
    args: {
        children: [
            <TabItem
                isSelected
                aria-controls="panel-preview"
                id="tab-preview"
                key="tab-preview"
                label="Preview"
                onClick={fn()}
            />,
            <TabItem
                aria-controls="panel-details"
                id="tab-details"
                key="tab-details"
                label="Details"
                onClick={fn()}
            />,
        ],
    },
    render: args => (
        <Tab {...args}>
            <TabItem
                isSelected
                icon={<Apps/>}
                label="Tab 1"
                onClick={fn()}
            />
            <TabItem
                icon={<Apps/>}
                label="Tab 2"
                onClick={fn()}
            />
            <TabItem
                isDisabled
                icon={<Apps/>}
                label="Tab 3"
                onClick={fn()}
            />
        </Tab>
    ),
} satisfies Story;

export const Reversed = {
    args: {
        children: [
            <TabItem
                isSelected
                aria-controls="panel-preview"
                id="tab-preview"
                key="tab-preview"
                label="Preview"
                onClick={fn()}
            />,
            <TabItem
                aria-controls="panel-details"
                id="tab-details"
                key="tab-details"
                label="Details"
                onClick={fn()}
            />,
        ],
    },
    render: args => (
        <Tab style={{ backgroundColor: '#333', padding: '20px' }} {...args}>
            <TabItem
                isReversed
                isSelected
                icon={<Apps/>}
                label="Tab 1"
                onClick={fn()}
            />
            <TabItem
                isReversed
                icon={<Apps/>}
                label="Tab 2"
                onClick={fn()}
            />
            <TabItem
                isDisabled
                isReversed
                icon={<Apps/>}
                label="Tab 3"
                onClick={fn()}
            />
        </Tab>
    ),
} satisfies Story;

export const SizeBig = {
    args: {
        children: [
            <TabItem
                isSelected
                aria-controls="panel-preview"
                id="tab-preview"
                key="tab-preview"
                label="Preview"
                onClick={fn()}
            />,
            <TabItem
                aria-controls="panel-details"
                id="tab-details"
                key="tab-details"
                label="Details"
                onClick={fn()}
            />,
        ],
    },
    render: args => (
        <Tab {...args}>
            <TabItem
                isSelected
                icon={<Apps/>}
                label="Tab 1"
                size="big"
                onClick={fn()}
            />
            <TabItem
                icon={<Apps/>}
                label="Tab 2"
                size="big"
                onClick={fn()}
            />
            <TabItem
                isDisabled
                icon={<Apps/>}
                label="Tab 3"
                size="big"
                onClick={fn()}
            />
        </Tab>
    ),
} satisfies Story;

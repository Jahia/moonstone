import { fn } from 'storybook/test';

import { Tab } from '../index';
import { TabItem } from './index';
import markdownNotes from './TabItem.md?raw';
import { tabItemSizes } from './TabItem.types';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/TabItem',
    component: TabItem,
    tags: ['interactive', 'test-dark-theme'],
    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'One view of a Tab.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof TabItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'isSelected': true,
        'id': 'tab-preview',
        'aria-controls': 'panel-preview',
        'label': 'Preview',
        'onClick': fn(),
    },
    render: args => (
        <>
            <Tab>
                <TabItem {...args}/>
            </Tab>
            <div aria-labelledby="tab-preview" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
} satisfies Story;

export const Overview = {
    args: {
        'isSelected': true,
        'id': 'tab-preview',
        'aria-controls': 'panel-preview',
        'label': 'Preview',
        'onClick': fn(),
        'icon': <Love/>,
    },
    render: args => (
        <>
            <section className="storyGrid">
                <Tab>
                    <TabItem {...args} data-state="default" id="tab-preview-default" label="Default"/>
                    <TabItem {...args} data-state="hover" id="tab-preview-hover" label="Hover"/>
                    <TabItem {...args} data-state="active" id="tab-preview-active" label="Active"/>
                    <TabItem {...args} data-state="focus-visible" id="tab-preview-focus-visible" label="Focus"/>
                    <TabItem
                        {...args}
                        isDisabled
                        data-state="disabled"
                        id="tab-preview-disabled"
                        label="Disabled"
                    />
                </Tab>
            </section>
            <div aria-labelledby="tab-preview-default" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: {
        'isSelected': true,
        'id': 'tab-preview',
        'aria-controls': 'panel-preview',
        'label': 'Preview',
        'onClick': fn(),
        'icon': <Love/>,
    },
    render: args => (
        <>
            <section className="storyGrid">
                <Tab>
                    {tabItemSizes.map((size, index) => (
                        <TabItem
                            key={size}
                            {...args}
                            id={`tab-preview-${index + 1}`}
                            label={size}
                            size={size}
                        />
                    ))}
                </Tab>
            </section>
            <div aria-labelledby="tab-preview-1" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
} satisfies Story;

export const Reversed = {
    args: {
        'isSelected': true,
        'id': 'tab-preview',
        'aria-controls': 'panel-preview',
        'label': 'Preview',
        'onClick': fn(),
        'icon': <Love/>,
        'isReversed': true,
    },
    render: args => (
        <>
            <section className="storyGrid">
                <Tab>
                    <TabItem {...args} data-state="default" id="tab-preview-default" label="Default"/>
                    <TabItem {...args} data-state="hover" id="tab-preview-hover" label="Hover"/>
                    <TabItem {...args} data-state="active" id="tab-preview-active" label="Active"/>
                    <TabItem {...args} data-state="focus-visible" id="tab-preview-focus-visible" label="Focus"/>
                    <TabItem
                        {...args}
                        isDisabled
                        data-state="disabled"
                        id="tab-preview-disabled"
                        label="Disabled"
                    />
                </Tab>
            </section>
            <div aria-labelledby="tab-preview-default" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Playground = {
    args: {
        'label': 'Content',
        'isSelected': true,
        'id': 'tab-preview',
        'aria-controls': 'panel-preview',
    },
    render: args => (
        <>
            <Tab>
                <TabItem {...args}/>
                <TabItem aria-controls="panel-preview" id="tab-preview-2" label="Metadata"/>
            </Tab>
            <div aria-labelledby="tab-preview" id="panel-preview" role="tabpanel">Preview content</div>
        </>
    ),
} satisfies Story;

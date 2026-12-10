import { useState } from 'react';

import { Tab } from './index';
import markdownNotes from './Tab.md?raw';
import { TabItem } from './TabItem';
import { Apps } from '~/icons';

import type { TabProps } from './Tab.types';
import type { StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/Tab',
    component: Tab,
    subcomponents: { TabItem },

    parameters: {
        layout: 'centered',
        componentSubtitle: 'Views of the same content, shown one at a time.',
        docs: { description: { component: markdownNotes } },
    },
};

export const _Tab: StoryObj<TabProps> = {
    render: (args) => {
        const [selectedTabItemLabel, setSelectedTabItemLabel] = useState('Tab 1');
        const handleClick = (label: string) => {
            setSelectedTabItemLabel(label);
        };

        return (
            <Tab {...args}>
                <TabItem
                    isSelected={selectedTabItemLabel === 'Tab 1'}
                    icon={<Apps/>}
                    label="Tab 1"
                    onClick={() => {
                        handleClick('Tab 1');
                    }}
                />
                <TabItem
                    isSelected={selectedTabItemLabel === 'Tab 2'}
                    icon={<Apps/>}
                    label="Tab 2"
                    onClick={() => {
                        handleClick('Tab 2');
                    }}
                />
                <TabItem
                    isDisabled
                    isSelected={selectedTabItemLabel === 'Tab 3'}
                    icon={<Apps/>}
                    label="Tab 3"
                    onClick={() => {
                        handleClick('Tab 3');
                    }}
                />
            </Tab>
        );
    },
};

export const Reversed: StoryObj<TabProps> = {
    render: (args) => {
        const [selectedTabItemLabel, setSelectedTabItemLabel] = useState('Tab 1');
        const handleClick = (label: string) => {
            setSelectedTabItemLabel(label);
        };

        return (
            <Tab style={{ backgroundColor: '#333', padding: '20px' }} {...args}>
                <TabItem
                    isReversed
                    isSelected={selectedTabItemLabel === 'Tab 1'}
                    icon={<Apps/>}
                    label="Tab 1"
                    onClick={() => {
                        handleClick('Tab 1');
                    }}
                />
                <TabItem
                    isReversed
                    isSelected={selectedTabItemLabel === 'Tab 2'}
                    icon={<Apps/>}
                    label="Tab 2"
                    onClick={() => {
                        handleClick('Tab 2');
                    }}
                />
                <TabItem
                    isDisabled
                    isReversed
                    isSelected={selectedTabItemLabel === 'Tab 3'}
                    icon={<Apps/>}
                    label="Tab 3"
                    onClick={() => {
                        handleClick('Tab 3');
                    }}
                />
            </Tab>
        );
    },
};

export const SizeBig: StoryObj<TabProps> = {
    render: (args) => {
        const [selectedTabItemLabel, setSelectedTabItemLabel] = useState('Tab 1');
        const handleClick = (label: string) => {
            setSelectedTabItemLabel(label);
        };

        return (
            <Tab {...args}>
                <TabItem
                    isSelected={selectedTabItemLabel === 'Tab 1'}
                    icon={<Apps/>}
                    label="Tab 1"
                    size="big"
                    onClick={() => {
                        handleClick('Tab 1');
                    }}
                />
                <TabItem
                    isSelected={selectedTabItemLabel === 'Tab 2'}
                    icon={<Apps/>}
                    label="Tab 2"
                    size="big"
                    onClick={() => {
                        handleClick('Tab 2');
                    }}
                />
                <TabItem
                    isDisabled
                    isSelected={selectedTabItemLabel === 'Tab 3'}
                    icon={<Apps/>}
                    label="Tab 3"
                    size="big"
                    onClick={() => {
                        handleClick('Tab 3');
                    }}
                />
            </Tab>
        );
    },
};

export const States: StoryObj<TabProps> = {
    render: args => (
        <Tab {...args}>
            <TabItem isSelected label="Selected"/>
            <TabItem data-state="default" label="Default"/>
            <TabItem data-state="hover" label="Hover"/>
            <TabItem data-state="active" label="Active"/>
            <TabItem data-state="focus-visible" label="Focus"/>
            <TabItem isDisabled data-state="disabled" label="Disabled"/>
        </Tab>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
};

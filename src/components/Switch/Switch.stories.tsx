import { useState } from 'react';

import { Switch } from './index';
import markdownNotes from './Switch.md?raw';

import type { SwitchProps } from './Switch.types';
import type { StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/Switch',
    component: Switch,
    tags: ['interactive'],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A setting that takes effect immediately, without a save step.',
        docs: { description: { component: markdownNotes } },
    // When enabled, the controlledSwitch doesn't work anymore. maybe it's fixed with storybook 7.4 (https://github.com/storybookjs/storybook/pull/23804)
    // Actions: {argTypesRegex: '^on.*'}
    },
    args: {
        'aria-label': 'switch component',
    },
};

export const Uncontrolled: StoryObj<SwitchProps> = {};

export const Controlled: StoryObj<SwitchProps> = {
    render: (args) => {
        const [checked, setChecked] = useState(false);

        const handleOnChange = () => {
            setChecked(!checked);
        };

        return (
            <Switch checked={checked} onChange={() => handleOnChange()} {...args}/>
        );
    },
};

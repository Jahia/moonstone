import markdownNotes from './CheckboxGroup.md?raw';
import { CheckboxItem } from './CheckboxItem';
import { CheckboxGroup } from './index';

import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
    title: 'Components/CheckboxGroup',
    component: CheckboxGroup,
    parameters: {
        layout: 'centered',
        knobs: { disable: true },
        storysource: { disable: true },
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Lets the user select any number of options.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        children: {
            table: {
                disable: true,
            },
        },
    },
} satisfies Meta<typeof CheckboxGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        name: 'languages',
        children: [
            <CheckboxItem id="language-en" key="language-en" label="English"/>,
            <CheckboxItem id="language-fr" key="language-fr" label="French"/>,
        ],
    },
} satisfies Story;

export const Disabled = {
    args: {
        name: 'disabled',
        isDisabled: true,
        children: [
            <CheckboxItem id="language-en" key="language-en" label="English"/>,
            <CheckboxItem id="language-fr" key="language-fr" label="French"/>,
        ],
    },
    render: args => (
        <CheckboxGroup {...args}>
            <CheckboxItem description="Miaouw" id="cat" label="Cat" value="cat"/>
            <CheckboxItem description="Ouah-ouah" id="dog" label="Dog" value="dog"/>
            <CheckboxItem
                isDisabled
                description="Disabled element"
                id="horse"
                label="Horse"
                value="horse"
            />
            <CheckboxItem id="bird" label="Bird without description" value="bird"/>
        </CheckboxGroup>
    ),
} satisfies Story;

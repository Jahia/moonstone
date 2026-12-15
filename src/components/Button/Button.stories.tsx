import markdownNotes from './Button.md?raw';
import { buttonColors, buttonSizes } from './Button.types';
import { Button } from './index';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Button',
    component: Button,
    tags: ['interactive', 'test-dark-theme'],

    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'The control that triggers an action when clicked.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        label: 'Save',
    },
} satisfies Story;

export const OverviewDefault = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/> },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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

export const OverviewGhost = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, variant: 'ghost' },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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

export const OverviewOutlined = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, variant: 'outlined' },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/> },
    render: args => (
        <section className="storyGrid">
            {buttonSizes.map(size => <Button key={size} {...args} label={size} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const ReversedDefault = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, isReversed: true },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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

export const ReversedGhost = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, variant: 'ghost', isReversed: true },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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

export const ReversedOutlined = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, variant: 'outlined', isReversed: true },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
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

export const OnlyIcon = {
    args: {
        'icon': <Love/>,
        'aria-label': 'Button with Love icon',
    },

    parameters: {
        controls: { exclude: ['variant', 'label'] },
    },
} satisfies Story;

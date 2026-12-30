import markdownNotes from './ButtonGroup.md?raw';
import { ButtonGroup } from './index';
import { Button } from '~/components/Button';
import { buttonColors, buttonSizes } from '~/components/Button/Button.types';
import { ChevronDown } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ButtonGroup',
    component: ButtonGroup,
    tags: ['test-dark-theme'],

    parameters: {
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        componentSubtitle: 'Related actions, joined as one unit.',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof ButtonGroup>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
    },
} satisfies Story;

export const OverviewDefault = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const OverviewGhost = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        variant: 'ghost',
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const OverviewOutlined = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        variant: 'outlined',
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const Sizes = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
    },
    render: args => (
        <section className="storyGrid">
            {buttonSizes.map(size => <ButtonGroup key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const ReversedDefault = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        isReversed: true,
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const ReversedGhost = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        variant: 'ghost',
        isReversed: true,
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const ReversedOutlined = {
    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        variant: 'outlined',
        isReversed: true,
    },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <ButtonGroup {...args} color={color}/>
                </section>
            ))}
        </>
    ),
} satisfies Story;

export const ButtonWithActions = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="Actions"/>
            <Button aria-label="button with down arrow icon" icon={<ChevronDown/>}/>
        </ButtonGroup>
    ),

    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        color: 'accent',
        size: 'big',
    },
} satisfies Story;

export const ButtonOutlinedWithActions = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="Actions"/>
            <Button aria-label="button with down arrow icon" icon={<ChevronDown/>}/>
        </ButtonGroup>
    ),

    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        color: 'accent',
        size: 'big',
        variant: 'outlined',
    },
} satisfies Story;

export const ButtonGroupWith1Button = {
    render: args => (
        <ButtonGroup {...args}>
            <Button label="Actions"/>
        </ButtonGroup>
    ),

    args: {
        children: [
            <Button key="publish" label="Publish"/>,
            <Button aria-label="Show more options" icon={<ChevronDown/>} key="more"/>,
        ],
        color: 'accent',
        size: 'big',
    },
} satisfies Story;

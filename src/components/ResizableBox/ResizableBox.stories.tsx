import clsx from 'clsx';
import { useState } from 'react';
import { fn } from 'storybook/test';

import { ResizableBox } from './index';
import markdownNotes from './ResizableBox.md?raw';
import { layout } from '~/globals/css-utils.js';

import type { ResizableBoxProps } from './ResizableBox.types';
import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/ResizableBox',
    component: ResizableBox,
    tags: ['internal', '!manifest', 'interactive'],
    parameters: {
        componentSubtitle: 'A side panel the user widens or narrows by dragging.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ResizableBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'role': 'region',
        'aria-label': 'Properties panel',
        'children': (
            <div
                className={clsx(layout.flexRow_center, layout.alignCenter, layout.flexFluid)}
                style={{ height: '100vh', background: 'yellow' }}
            >
                content resizable
            </div>
        ),
    },
} satisfies Story;

export const Overview = {
    args: {
        'role': 'region',
        'aria-label': 'Properties panel',
        'children': (
            <div
                className={clsx(layout.flexRow_center, layout.alignCenter, layout.flexFluid)}
                style={{ height: '100vh', background: 'yellow' }}
            >
                content resizable
            </div>
        ),
    },
    render: args => (
        <section className="storyGrid">
            <ResizableBox {...args} data-state="default"/>
            <ResizableBox {...args} data-state="hover"/>
            <ResizableBox {...args} data-state="active"/>
            <ResizableBox {...args} data-state="focus-visible"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'role': 'region',
        'aria-label': 'Properties panel',
        'children': (
            <div
                className={clsx(layout.flexRow_center, layout.alignCenter, layout.flexFluid)}
                style={{ height: '100vh', background: 'yellow' }}
            >
                content resizable
            </div>
        ),
    },
    render: (args) => {
        const [size, setSize] = useState<ResizableBoxProps['size']>({ width: '100%', height: 'auto' });
        return (
            <ResizableBox
                {...args}
                size={size}
                onResizeStop={(event, direction, elementRef) => setSize({ width: elementRef.offsetWidth, height: 'auto' })}
            />
        );
    },
} satisfies Story;

export const Actions = {
    // At its maxWidth of 600 px, the box and its handle are wider than the 414 px of the tester iframe
    parameters: { visual: { width: 700 } },
    args: {
        'role': 'region',
        'aria-label': 'Properties panel',
        'maxWidth': 600,
        'minWidth': 100,
        'onResizeStart': fn(),
        'onResizeStop': fn(),
        'onResizing': fn(),
        'children': (
            <div
                className={clsx(layout.flexRow_center, layout.alignCenter, layout.flexFluid)}
                style={{ height: '100vh', background: 'yellow' }}
            >
                content resizable
            </div>
        ),
    },
} satisfies Story;

import markdownNotes from './BreadcrumbItem.md?raw';
import { Breadcrumb, BreadcrumbItem } from '~/components';
import { buttonColors } from '~/components/Button/Button.types';
import { Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/BreadcrumbItem',
    component: BreadcrumbItem,
    tags: ['interactive', 'test-dark-theme'],
    decorators: [
        StoryCmp => (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    argTypes: { color: { table: { disable: true } } },
    parameters: {
        componentSubtitle: 'One level of a Breadcrumb\'s path.',
        docs: { description: { component: markdownNotes } },
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof BreadcrumbItem>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { label: 'Home' },
    render: args => (
        <Breadcrumb>
            <BreadcrumbItem {...args}/>
        </Breadcrumb>
    ),
} satisfies Story;

export const Overview = {
    args: { label: 'Home', icon: <Love/>, iconEnd: <Love/> },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Breadcrumb>
                        <BreadcrumbItem {...args} color={color} data-state="default" label="Default"/>
                        <BreadcrumbItem {...args} color={color} data-state="hover" label="Hover"/>
                        <BreadcrumbItem {...args} color={color} data-state="active" label="Active"/>
                        <BreadcrumbItem {...args} color={color} data-state="focus-visible" label="Focus"/>
                        <BreadcrumbItem
                            {...args}
                            isDisabled
                            color={color}
                            data-state="disabled"
                            label="Disabled"
                        />
                    </Breadcrumb>
                </section>
            ))}
        </>
    ),
    parameters: {
        // Five items with two icons each are wider than the 414 px of the tester iframe
        visual: { width: 600 },
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Reversed = {
    args: { label: 'Home', icon: <Love/>, iconEnd: <Love/>, isReversed: true },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Breadcrumb>
                        <BreadcrumbItem {...args} color={color} data-state="default" label="Default"/>
                        <BreadcrumbItem {...args} color={color} data-state="hover" label="Hover"/>
                        <BreadcrumbItem {...args} color={color} data-state="active" label="Active"/>
                        <BreadcrumbItem {...args} color={color} data-state="focus-visible" label="Focus"/>
                        <BreadcrumbItem
                            {...args}
                            isDisabled
                            color={color}
                            data-state="disabled"
                            label="Disabled"
                        />
                    </Breadcrumb>
                </section>
            ))}
        </>
    ),
    parameters: {
        // Five items with two icons each are wider than the 414 px of the tester iframe
        visual: { width: 600 },
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Basic = {
    args: {
        label: 'beadcrumbItem',
    },
    render: args => (
        <Breadcrumb>
            <BreadcrumbItem {...args}/>
            <BreadcrumbItem {...args}/>
        </Breadcrumb>
    ),
} satisfies Story;

export const LongLabels = {
    args: {
        label: 'Very long long long long long long long long long long label',
    },
    render: args => (
        <Breadcrumb>
            <BreadcrumbItem {...args}/>
            <BreadcrumbItem {...args}/>
        </Breadcrumb>
    ),
} satisfies Story;

export const WithIcons = {
    args: {
        icon: <Love/>,
        label: 'breadcrumbItem',
    },
    render: args => (
        <Breadcrumb>
            <BreadcrumbItem {...args}/>
            <BreadcrumbItem {...args}/>
        </Breadcrumb>
    ),
} satisfies Story;

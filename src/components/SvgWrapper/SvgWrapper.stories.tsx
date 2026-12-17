import { SvgWrapper } from './index';
import markdownNotes from './SvgWrapper.md?raw';
import { svgWrapperSizes } from './SvgWrapper.types';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Utilities/SvgWrapper',
    component: SvgWrapper,

    // Decorators: [
    //     storyFn => (
    //         <section className="storyWrapper">
    //             <section className="storyColumn">{storyFn()}</section>
    //         </section>
    //     )
    // ],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'An inline SVG shown at icon scale.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof SvgWrapper>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'svg': (
            <svg fill="none" viewBox="0 0 24 24">
                <path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z" fill="currentColor"/>
            </svg>
        ),
        'role': 'img',
        'aria-label': 'Company logo',
    },
} satisfies Story;

export const Sizes = {
    args: {
        'svg': (
            <svg fill="none" viewBox="0 0 24 24">
                <path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z" fill="currentColor"/>
            </svg>
        ),
        'role': 'img',
        'aria-label': 'Company logo',
    },
    render: args => (
        <section className="storyGrid">
            {svgWrapperSizes.map(size => <SvgWrapper key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

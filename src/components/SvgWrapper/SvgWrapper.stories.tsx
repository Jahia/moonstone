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
                <path d="M12 2 2 7l10 5 10-5-10-5z" fill="currentColor"/>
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
                <path d="M12 2 2 7l10 5 10-5-10-5z" fill="currentColor"/>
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

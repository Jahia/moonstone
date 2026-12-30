import markdownNotes from './ImgWrapper.md?raw';
import { imgWrapperSizes } from './ImgWrapper.types';
import { ImgWrapper } from './index';
import icon from '~/__storybook__/assets/img-icon.webp';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Utilities/ImgWrapper',
    component: ImgWrapper,
    parameters: {
        componentSubtitle: 'An image shown at icon scale.',
        layout: 'centered',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof ImgWrapper>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        src: icon,
        alt: 'Partner logo',
    },
} satisfies Story;

export const Sizes = {
    args: {
        src: icon,
        alt: 'Partner logo',
    },
    render: args => (
        <section className="storyGrid">
            {imgWrapperSizes.map(size => <ImgWrapper key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

import markdownNotes from './CardSelector.md?raw';
import { CardSelector } from './index';
import imgIcon from '~/__storybook__/assets/img-icon.webp';
import imgVertical from '~/__storybook__/assets/img-vertical.webp';
import { Button } from '~/components/Button';
import { Chip } from '~/components/Chip';
import { Close, FileImage, Lock, Love } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/CardSelector',
    component: CardSelector,
    tags: ['new', 'interactive'],

    parameters: {
        componentSubtitle: 'The selected item of a content-picker field.',
        docs: { description: { component: markdownNotes } },
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
    },
} satisfies Meta<typeof CardSelector>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        id: 'hero-image',
        displayName: 'Hero image',
    },
} satisfies Story;

export const Overview = {
    args: {
        id: 'hero-image',
        displayName: 'Hero image',
        systemName: 'system name',
        chips: [<Chip color="accent" icon={<FileImage/>} key="chip" label="image"/>, <Chip color="danger" icon={<Lock/>} key="chip2" label="marked for deletion"/>],
        information: 'more information',
        cardAction: <Button aria-label="Remove" icon={<Close/>} key="btn" variant="ghost"/>,
    },
    render: args => (
        <section className="storyColumn">
            <CardSelector {...args} data-state="default" id="hero-image-default"/>
            <CardSelector {...args} data-state="hover" id="hero-image-hover"/>
            <CardSelector {...args} data-state="active" id="hero-image-active"/>
            <CardSelector {...args} data-state="focus-visible" id="hero-image-focus-visible"/>
            <CardSelector {...args} isDisabled data-state="disabled" id="hero-image-disabled"/>
        </section>
    ),
    parameters: {
        // A card takes the width of its column: 500 px show its information without an ellipsis
        visual: { width: 500 },
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Image = {
    args: {
        id: 'cardSelector',
        displayName: 'Item name',
        systemName: 'system name',
        thumbnail: imgVertical,
        thumbnailAlt: 'preview-img',
        information: 'more information',
        chips: [<Chip color="accent" icon={<FileImage/>} key="chip" label="image"/>, <Chip color="danger" icon={<Lock/>} key="chip2" label="marked for deletion"/>],
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

export const Icon = {
    args: {
        id: 'cardSelector',
        displayName: 'Item name',
        systemName: 'system name',
        thumbnail: imgIcon,
        thumbnailAlt: 'preview-img',
        thumbnailType: 'icon',
        information: 'more information',
        chips: [<Chip color="accent" icon={<FileImage/>} key="chip" label="image"/>, <Chip color="danger" icon={<Lock/>} key="chip2" label="marked for deletion"/>],
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

export const IconComponent = {
    args: {
        id: 'cardSelector',
        displayName: 'Item name',
        systemName: 'system name',
        thumbnail: <Love className="test" id="test"/>,
        thumbnailAlt: 'preview-img',
        thumbnailType: 'icon',
        information: 'more information',
        chips: [<Chip color="accent" icon={<FileImage/>} key="chip" label="image"/>, <Chip color="danger" icon={<Lock/>} key="chip2" label="marked for deletion"/>],
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

export const Actions = {
    args: {
        id: 'cardSelector',
        displayName: 'Item name',
        systemName: 'system name',
        thumbnail: imgVertical,
        thumbnailAlt: 'preview-img',
        information: 'more information',
        chips: [<Chip color="accent" icon={<FileImage/>} key="chip" label="image"/>, <Chip color="danger" icon={<Lock/>} key="chip2" label="marked for deletion"/>],
        cardAction: <Button aria-label="Remove" icon={<Close/>} key="btn" variant="ghost"/>,
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

export const NoChips = {
    args: {
        id: 'cardSelector',
        displayName: 'Item name',
        systemName: 'system name',
        thumbnail: imgVertical,
        thumbnailAlt: 'preview-img',
        information: 'more information',
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

export const Error = {
    args: {
        id: 'hero-image',
        displayName: 'Hero image',
        hasError: true,
        errorMessage: 'Broken reference',
    },
    render: args => <div style={{ maxWidth: '100vw' }}><CardSelector {...args}/></div>,
} satisfies Story;

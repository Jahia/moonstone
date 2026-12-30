import clsx from 'clsx';
import React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import './spacings.stories.scss';
import '~/__storybook__/storybook.scss';

type SpacingProps = {
    readonly name: string;
};
export const Spacing: React.FC<SpacingProps> = ({ name }) => {
    return (
        <div className="storyItem">
            <p>{name}</p>
            <div className={clsx([`spacing-${name}`])}/>
        </div>
    );
};

const meta: Meta = {
    title: 'Tokens/Spacings',
    // .storyWrapper has a min-width of 600 px
    parameters: { visual: { width: 700 } },
    excludeStories: ['Spacing'],
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
    render: () => (
        <section className="storyWrapper">
            <Spacing name="nano"/>
            <Spacing name="small"/>
            <Spacing name="medium"/>
            <Spacing name="large"/>
            <Spacing name="big"/>
            <Spacing name="huge"/>
        </section>
    ),
};

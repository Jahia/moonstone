import React from 'react';

import markdownNotes from './Icons.md?raw';
import { Love } from '~/icons';
import * as Icons from '~/icons/components';

import '~/__storybook__/storybook.scss';

const iconsName = Object.keys(Icons) as (keyof typeof Icons)[];
type IconWrapperProps = {
    readonly iconName: keyof typeof Icons;
    readonly size?: 'small' | 'default' | 'big';
};

export const IconWrapper: React.FC<IconWrapperProps> = ({ iconName, size }) => {
    return (
        <div className="storyGridItem">
            {React.createElement(
                Icons[iconName],
                { size: size },
            )}
            <span>{iconName}</span>
        </div>
    );
};

// Display all icons from `icons/asset`
function displayIcons() {
    const allIcons = [];

    for (const name of iconsName) {
        allIcons.push(
            <IconWrapper
                iconName={name}
                key={`key-${name}`}
                size="big"
                // Color={color}
            />,
        );
    }

    return allIcons;
}

export default {
    title: 'Tokens/Icons',
    component: Icons,
    // Decorators: [withKnobs],

    parameters: {
    // ComponentSubtitle: 'Icons',
        docs: { description: { component: markdownNotes } },
    },

    excludeStories: ['IconWrapper'],
};

export const _Default = () => (
    <section className="storyGrid storyGrid_dense">{displayIcons()}</section>
);
// The visual test screenshots the icons as a square: 11 columns of 22 rows
_Default.parameters = { visual: { width: 1710 } };

export const Colored = () => <Love color="red"/>;

// Export const Playground = () => (
//     <IconWrapper
//         iconName={select('Choose your icon', iconsName, 'Edit')}
//         size={iconsSize()}
//         // color={iconsColor()}
//   />
// );

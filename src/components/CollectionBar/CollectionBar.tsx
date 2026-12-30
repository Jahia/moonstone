import clsx from 'clsx';
import React from 'react';

import { layout } from '~/globals/css-utils.js';

import type { CollectionBarProps } from './CollectionBar.types';

import styles from './CollectionBar.module.scss';

export const CollectionBar = React.forwardRef<HTMLDivElement, CollectionBarProps>(({
    start,
    end,
    className,
    ...props
}, ref) => (
    <div
        className={clsx(styles.collectionBar, layout.flexRow, layout.alignCenter, className)}
        ref={ref}
        role="group"
        {...props}
        data-moonstone="CollectionBar"
    >
        <div className={clsx(styles.collectionBar_start, layout.flexRow, layout.alignCenter)}>{start}</div>
        <div className={clsx(styles.collectionBar_end, layout.flexRow_reverse, layout.alignCenter)}>{end}</div>
    </div>
));

CollectionBar.displayName = 'CollectionBar';

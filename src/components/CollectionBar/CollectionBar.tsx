import clsx from 'clsx';
import React from 'react';

import type { CollectionBarProps } from './CollectionBar.types';

import styles from './CollectionBar.module.scss';

export const CollectionBar = React.forwardRef<HTMLDivElement, CollectionBarProps>(({
    start,
    end,
    className,
    ...props
}, ref) => (
    <div
        className={clsx(styles.collectionBar, className)}
        ref={ref}
        role="group"
        {...props}
        data-moonstone="CollectionBar"
    >
        <div className={styles.collectionBar_start}>{start}</div>
        <div className={styles.collectionBar_end}>{end}</div>
    </div>
));

CollectionBar.displayName = 'CollectionBar';

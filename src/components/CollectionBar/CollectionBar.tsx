import clsx from 'clsx';
import React from 'react';

import type { CollectionBarProps } from './CollectionBar.types';

import styles from './CollectionBar.module.scss';

export const CollectionBar: React.FC<CollectionBarProps> = ({
    children,
    end,
    searchInputWidth,
    className,
    style,
    ...props
}) => (
    <div
        className={clsx(styles.collectionBar, className)}
        role="group"
        // The stylesheet reads the width of the search from this variable
        style={{
            ...style,
            '--moon-collectionBar-searchInputWidth': searchInputWidth,
        } as React.CSSProperties}
        {...props}
        data-moonstone="CollectionBar"
    >
        <div className={styles.collectionBar_start}>{children}</div>
        {end && <div className={styles.collectionBar_end}>{end}</div>}
    </div>
);

CollectionBar.displayName = 'CollectionBar';

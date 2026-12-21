import clsx from 'clsx';
import React from 'react';

import type { CollectionBarProps } from './CollectionBar.types';

import styles from './CollectionBar.module.scss';

export const CollectionBar: React.FC<CollectionBarProps> = ({
    children,
    end,
    className,
    ...props
}) => (
    <div
        className={clsx(styles.collectionBar, className)}
        role="group"
        {...props}
        data-moonstone="CollectionBar"
    >
        <div className={styles.collectionBar_start}>{children}</div>
        {end && <div className={styles.collectionBar_end}>{end}</div>}
    </div>
);

CollectionBar.displayName = 'CollectionBar';

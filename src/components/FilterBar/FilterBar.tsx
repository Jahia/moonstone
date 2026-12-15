import clsx from 'clsx';
import React from 'react';

import type { FilterBarProps } from './FilterBar.types';

import styles from './FilterBar.module.scss';

export const FilterBar: React.FC<FilterBarProps> = ({
    children,
    end,
    className,
    ...props
}) => (
    <div
        className={clsx(styles.filterBar, className)}
        role="group"
        {...props}
        data-moonstone="FilterBar"
    >
        <div className={styles.filterBar_start}>{children}</div>
        {end && <div className={styles.filterBar_end}>{end}</div>}
    </div>
);

FilterBar.displayName = 'FilterBar';

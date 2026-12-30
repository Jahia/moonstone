import clsx from 'clsx';
import React, { useLayoutEffect, useRef, useState } from 'react';

import { Checkbox } from '~/components/Checkbox';
import { Tooltip } from '~/components/Tooltip';
import { Typography } from '~/components/Typography';
import { isTruncated } from '~/utils/helpers';

import type { ColumnChooserColumn } from './ColumnChooser.types';

import styles from './ColumnChooser.module.scss';

type ColumnChooserRowProps = Pick<React.ComponentPropsWithoutRef<'li'>, 'className' | 'onDragOver' | 'onDrop'> & {
    readonly id: string;
    readonly column: ColumnChooserColumn;
    readonly isVisible: boolean;
    readonly onToggle: () => void;
    readonly restoreFocus: () => void;
    readonly handle?: React.ReactNode;
    readonly arrows?: React.ReactNode;
};

export const ColumnChooserRow = ({
    id, column, isVisible, onToggle, restoreFocus, handle, arrows, className, ...props
}: ColumnChooserRowProps) => {
    const nameRef = useRef<HTMLElement>(null);
    const [isCut, setIsCut] = useState(false);

    // Only the layout tells whether the name is cut
    useLayoutEffect(() => {
        setIsCut(isTruncated(nameRef.current));
    }, [column.label]);

    // In the row, because adding the Tooltip of a cut name also replaces the checkbox
    useLayoutEffect(restoreFocus);

    const checkbox = (
        <Typography className={clsx(styles.columnChooser_label, column.isLocked && styles.columnChooser_label_disabled)} component="label">
            <Checkbox isDisabled={column.isLocked} checked={isVisible} id={id} onChange={onToggle}/>
            <Typography isNowrap component="span" ref={nameRef}>{column.label}</Typography>
        </Typography>
    );

    return (
        <li {...props} className={clsx(styles.columnChooser_row, className)}>
            <span className={styles.columnChooser_handle}>{handle}</span>
            <div className={styles.columnChooser_name}>
                {isCut ? <Tooltip label={column.label}>{checkbox}</Tooltip> : checkbox}
            </div>
            {arrows}
        </li>
    );
};

ColumnChooserRow.displayName = 'ColumnChooserRow';

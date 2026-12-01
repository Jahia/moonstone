import {
    autoUpdate,
    flip,
    FloatingFocusManager,
    FloatingPortal,
    offset,
    shift,
    useDismiss,
    useFloating,
    useInteractions,
} from '@floating-ui/react';
import clsx from 'clsx';
import React, { useId } from 'react';

import { Typography } from '~/components/Typography';
import { shouldIgnoreKey } from '~/hooks';

import styles from './Popover.module.scss';

// `outside`: a click outside the popup, or the focus that leaves it
export type PopoverCloseReason = 'escape' | 'outside';

type PopoverProps = {
    /** The element below which the popup sits. The popup stays open while the focus is in it */
    anchor: HTMLElement;
    /** Title of the popup, which names the dialog */
    title: string;
    children: React.ReactNode;
    onClose: (reason: PopoverCloseReason) => void;
    className?: string;
};

/**
 * A non-modal dialog below a control, with the look of a Menu. Internal: the library does not export it.
 * It renders in a portal, so a transformed or clipping ancestor does not move it.
 * The control that opens it handles its own Escape, with the focus on it
 */
export const Popover = ({
    anchor,
    title,
    children,
    onClose,
    className,
}: PopoverProps) => {
    const titleId = useId();
    const { refs, floatingStyles, context } = useFloating({
        open: true,
        onOpenChange: (isOpen) => {
            if (!isOpen) {
                onClose('outside');
            }
        },
        elements: { reference: anchor },
        placement: 'bottom-start',
        strategy: 'fixed',
        middleware: [offset(4), flip({ padding: 8 }), shift({ padding: 8 })],
        whileElementsMounted: autoUpdate,
    });
    // Escape is handled on the dialog, so that a Drawer or a Modal around it does not close on the same key
    const dismiss = useDismiss(context, {
        escapeKey: false,
        outsidePressEvent: 'click',
    });
    const { getFloatingProps } = useInteractions([dismiss]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
        if (e.key === 'Escape' && !shouldIgnoreKey(e)) {
            e.stopPropagation();
            onClose('escape');
        }
    };

    return (
        <FloatingPortal>
            <FloatingFocusManager context={context} modal={false} returnFocus={false}>
                <div
                    aria-labelledby={titleId}
                    className={clsx(styles.popover, className)}
                    ref={refs.setFloating}
                    role="dialog"
                    style={floatingStyles}
                    {...getFloatingProps({ onKeyDown: handleKeyDown })}
                >
                    {/* The padding sits on a wrapper, as on the li of a MenuItem: the reset of Typography outranks a class on it */}
                    <div className={styles.popover_title}>
                        <Typography id={titleId} variant="caption" weight="bold">{title}</Typography>
                    </div>
                    <div className={styles.popover_body}>
                        {children}
                    </div>
                </div>
            </FloatingFocusManager>
        </FloatingPortal>
    );
};

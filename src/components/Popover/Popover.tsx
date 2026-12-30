import {
    autoUpdate,
    flip,
    FloatingFocusManager,
    FloatingPortal,
    offset,
    shift,
    size,
    useDismiss,
    useFloating,
    useInteractions,
} from '@floating-ui/react';
import { getNextTabbable } from '@floating-ui/react/utils';
import React, { useEffect, useId, useRef } from 'react';

import { Typography } from '~/components/Typography';
import { shouldIgnoreKey } from '~/hooks';

import type { PopoverProps } from './Popover.types';
import type { MiddlewareState } from '@floating-ui/react';

import styles from './Popover.module.scss';

// Takes the focus that Tab moves out of the popup
const FocusGuard = ({ onFocus }: { readonly onFocus: React.FocusEventHandler }) => (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- it never keeps the focus, onFocus moves it at once
    <span className={styles.popover_guard} tabIndex={0} onFocus={onFocus}/>
);

export const Popover: React.FC<PopoverProps> = ({
    anchorEl,
    title,
    children,
    onClose,
}) => {
    const titleId = useId();
    const returnFocusRef = useRef<HTMLElement | null>(anchorEl);

    const { refs, floatingStyles, context } = useFloating({
        open: true,
        onOpenChange: () => {
            // Only a click outside comes here: the focus stays where the user clicked
            returnFocusRef.current = null;
            onClose();
        },
        elements: { reference: anchorEl },
        placement: 'bottom-start',
        strategy: 'fixed',
        // A transform would move the fixed menu of a Dropdown in the content
        transform: false,
        middleware: [
            offset(4),
            flip({ padding: 8 }),
            shift({ padding: 8 }),
            size({
                padding: 8,
                apply: ({ availableHeight, elements }: MiddlewareState & { availableHeight: number }) => {
                    elements.floating.style.maxHeight = `${availableHeight}px`;
                },
            }),
        ],
        whileElementsMounted: autoUpdate,
    });
    const dismiss = useDismiss(context, {
        escapeKey: false,
        outsidePressEvent: 'click',
    });
    const { getFloatingProps } = useInteractions([dismiss]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Escape' && !shouldIgnoreKey(e)) {
            // Stops a Modal around the popup from closing on the same Escape
            e.stopPropagation();
            onClose();
        }
    };

    // Removing or disabling the focused control moves the focus to the body, where no React handler of the popup sees Escape
    useEffect(() => {
        const handleBodyKeyDown = (e: KeyboardEvent) => {
            if (e.target === document.body && e.key === 'Escape' && !shouldIgnoreKey(e)) {
                e.stopPropagation();
                onClose();
            }
        };

        document.body.addEventListener('keydown', handleBodyKeyDown);
        return () => document.body.removeEventListener('keydown', handleBodyKeyDown);
    }, [onClose]);

    const handleTabBefore = () => {
        anchorEl.focus();
        onClose();
    };

    const handleTabAfter = (e: React.FocusEvent) => {
        // The next control is found from the focused one
        anchorEl.focus();
        const next = getNextTabbable(anchorEl);
        // With no control after the anchor, the next one is the first guard of the popup
        if (!e.currentTarget.parentElement?.contains(next)) {
            next?.focus();
        }

        onClose();
    };

    return (
        <FloatingPortal preserveTabOrder={false}>
            {/* The guards of floating-ui follow the place of the popup in the page, not its anchor, and Shift+Tab does not close it */}
            <FloatingFocusManager
                closeOnFocusOut={false}
                context={context}
                guards={false}
                modal={false}
                returnFocus={returnFocusRef}
            >
                <>
                    <FocusGuard onFocus={handleTabBefore}/>
                    <div
                        aria-labelledby={titleId}
                        className={styles.popover}
                        ref={refs.setFloating}
                        role="dialog"
                        style={floatingStyles}
                        {...getFloatingProps({
                            onKeyDown: handleKeyDown,
                            // A drag ends with no click, and useDismiss would then ignore the next click outside
                            onDragEnd: (e: React.DragEvent<HTMLElement>) => e.currentTarget.click(),
                        })}
                    >
                        <Typography component="h4" id={titleId} variant="caption" weight="bold">{title}</Typography>
                        {children}
                    </div>
                    <FocusGuard onFocus={handleTabAfter}/>
                </>
            </FloatingFocusManager>
        </FloatingPortal>
    );
};

Popover.displayName = 'Popover';

import type React from 'react';

/**
 * Why the popup closed: `escape`, or `outside` for a click outside the popup or the focus that leaves it
 */
export type PopoverCloseReason = 'escape' | 'outside';

export type PopoverProps = {
    /**
     * The element below which the popup sits. The popup stays open while the focus is in it
     */
    anchor: HTMLElement;

    /**
     * Title of the popup, which names the dialog
     */
    title: string;

    /**
     * Content of the popup
     */
    children: React.ReactNode;

    /**
     * Called when the user closes the popup with Escape, a click outside or the focus that leaves it
     * @param reason - Why the popup closed.
     */
    onClose: (reason: PopoverCloseReason) => void;

    /**
     * Additional class name
     */
    className?: string;
};

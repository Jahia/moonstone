import type React from 'react';

export type PopoverProps = {
    /**
     * The control that opens the popup, such as `event.currentTarget` of its click. The popup sits below it, and gives it the focus back
     */
    anchorEl: HTMLElement;

    /**
     * Title at the top of the popup, which names the dialog
     */
    title: string;

    /**
     * Content of the popup. It scrolls when the window is too short
     */
    children: React.ReactNode;

    /**
     * Called when the user closes the popup with Escape, with a click outside or with Tab. Stop rendering the popup then
     */
    onClose: () => void;
};

import { render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { userEvent } from 'vitest/browser';

import { Popover } from './index';
import { DateTimeInput, Modal } from '~/components';

import type { ReactNode } from 'react';

type HarnessProps = {
    readonly children?: (close: () => void) => ReactNode;
    readonly style?: React.CSSProperties;
    readonly onClose?: () => void;
    readonly isLast?: boolean;
};

// The popup is rendered away from the control that opens it, as a component can do
const Harness = ({
    children,
    style,
    onClose,
    isLast,
}: HarnessProps) => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const close = () => setAnchorEl(null);

    return (
        <>
            <button type="button">before</button>
            <button style={style} type="button" onClick={e => setAnchorEl(anchorEl ? null : e.currentTarget)}>Open</button>
            {!isLast && (
                <>
                    <button type="button">after</button>
                    <input aria-label="Elsewhere"/>
                </>
            )}
            <p style={{ marginTop: 300 }}>Plain text</p>
            {anchorEl && (
                <Popover
                    anchorEl={anchorEl}
                    title="Columns"
                    onClose={() => {
                        onClose?.();
                        close();
                    }}
                >
                    {children?.(close) ?? (
                        <>
                            <input aria-label="First"/>
                            <button type="button">Last</button>
                        </>
                    )}
                </Popover>
            )}
        </>
    );
};

const RemovableButton = () => {
    const [isShown, setIsShown] = useState(true);
    return isShown ? <button type="button" onClick={() => setIsShown(false)}>Remove</button> : null;
};

const getTrigger = () => screen.getByRole('button', { name: 'Open' });
const getPopover = () => screen.getByRole('dialog', { name: 'Columns' });
const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog', { name: 'Columns' })).toBeNull());

const openPopover = async () => {
    getTrigger().focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(getPopover()).toContainElement(document.activeElement as HTMLElement));
};

const openCalendar = async () => {
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Date' })).toHaveFocus());
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('grid');
};

describe('Popover', () => {
    it('sits below the control that opens it', async () => {
        render(<Harness/>);
        await openPopover();
        const trigger = getTrigger().getBoundingClientRect();
        const popover = getPopover().getBoundingClientRect();
        expect(popover.top).toBeGreaterThanOrEqual(trigger.bottom);
        expect(popover.left).toBeCloseTo(Math.max(trigger.left, 8), 0);
    });

    it.each([
        ['opened from its bottom edge', { bottom: 0, left: 180 }, 300],
        ['larger than it', { top: 150, right: 0 }, 2000],
    ])('stays inside the window when %s', async (_name, place, size) => {
        render(<Harness style={{ position: 'fixed', ...place }}>{() => <div style={{ width: size, height: size, flex: 'none' }}/>}</Harness>);
        await openPopover();
        const popover = getPopover().getBoundingClientRect();
        expect(popover.top).toBeGreaterThanOrEqual(0);
        expect(popover.left).toBeGreaterThanOrEqual(0);
        expect(popover.bottom).toBeLessThanOrEqual(window.innerHeight);
        expect(popover.right).toBeLessThanOrEqual(window.innerWidth);
    });

    it('closes with a click outside and leaves the focus on the clicked control', async () => {
        render(<Harness/>);
        await openPopover();
        await userEvent.click(screen.getByRole('textbox', { name: 'Elsewhere' }));
        await expectClosed();
        expect(screen.getByRole('textbox', { name: 'Elsewhere' })).toHaveFocus();
    });

    it('does not take the focus back after a click on plain text', async () => {
        render(<Harness/>);
        await openPopover();
        await userEvent.click(screen.getByText('Plain text'));
        await expectClosed();
        expect(document.body).toHaveFocus();
    });

    it('closes with the first click outside after a drag in its content', async () => {
        render(<Harness>{() => <><div draggable>Row</div><button type="button">Target</button></>}</Harness>);
        await openPopover();
        await userEvent.dragAndDrop(screen.getByText('Row'), screen.getByRole('button', { name: 'Target' }));
        expect(getPopover()).toBeVisible();
        await userEvent.click(screen.getByText('Plain text'));
        await expectClosed();
    });

    it('stays open after a click in the calendar of its content', async () => {
        render(<Harness>{() => <DateTimeInput aria-label="Date" defaultValue="2026-03-30" locale="en" type="date"/>}</Harness>);
        await openPopover();
        await openCalendar();
        await userEvent.click(screen.getByRole('button', { name: /March 12th, 2026/ }));
        await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
        expect(getPopover()).toBeVisible();
    });

    it('returns the focus to the control that opened it when its content closes it', async () => {
        render(<Harness>{close => <button type="button" onClick={close}>Apply</button>}</Harness>);
        await openPopover();
        await userEvent.click(screen.getByRole('button', { name: 'Apply' }));
        await expectClosed();
        await waitFor(() => expect(getTrigger()).toHaveFocus());
    });
});

describe('Popover keyboard', () => {
    it('moves the focus to its first control when it opens', async () => {
        render(<Harness/>);
        await openPopover();
        await waitFor(() => expect(screen.getByRole('textbox', { name: 'First' })).toHaveFocus());
    });

    it('closes with Escape before the Modal around it and returns the focus', async () => {
        const onOpenChange = vi.fn();
        render(<Modal isOpen aria-label="Settings" onOpenChange={onOpenChange}><Harness/></Modal>);
        // The Modal moves focus into the dialog once open
        await waitFor(() => expect(screen.getByRole('dialog', { name: 'Settings' })).toContainElement(document.activeElement as HTMLElement));
        await openPopover();
        await userEvent.keyboard('{Escape}');
        await expectClosed();
        await waitFor(() => expect(getTrigger()).toHaveFocus());
        expect(onOpenChange).not.toHaveBeenCalled();
        await userEvent.keyboard('{Escape}');
        expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything(), 'escape-key');
    });

    it('closes with Escape before the Modal around it once its focused control is removed', async () => {
        const onOpenChange = vi.fn();
        render(<Modal isOpen aria-label="Settings" onOpenChange={onOpenChange}><Harness>{() => <RemovableButton/>}</Harness></Modal>);
        await waitFor(() => expect(screen.getByRole('dialog', { name: 'Settings' })).toContainElement(document.activeElement as HTMLElement));
        await openPopover();
        await userEvent.keyboard('{Enter}');
        await waitFor(() => expect(document.body).toHaveFocus());
        await userEvent.keyboard('{Escape}');
        await expectClosed();
        await waitFor(() => expect(getTrigger()).toHaveFocus());
        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('closes once with Tab when no control follows the one that opened it', async () => {
        const onClose = vi.fn();
        render(<Harness isLast onClose={onClose}/>);
        await openPopover();
        screen.getByRole('button', { name: 'Last' }).focus();
        await userEvent.keyboard('{Tab}');
        await expectClosed();
        expect(onClose).toHaveBeenCalledOnce();
        expect(getTrigger()).toHaveFocus();
    });

    it('closes with Tab past its last control and moves the focus after the control that opened it', async () => {
        render(<Harness/>);
        await openPopover();
        screen.getByRole('button', { name: 'Last' }).focus();
        await userEvent.keyboard('{Tab}');
        await expectClosed();
        expect(screen.getByRole('button', { name: 'after' })).toHaveFocus();
    });

    it('closes with Shift+Tab before its first control and returns the focus', async () => {
        render(<Harness/>);
        await openPopover();
        await waitFor(() => expect(screen.getByRole('textbox', { name: 'First' })).toHaveFocus());
        await userEvent.keyboard('{Shift>}[Tab]{/Shift}');
        await expectClosed();
        expect(getTrigger()).toHaveFocus();
    });

    it('stays open when Escape closes the calendar of its content', async () => {
        render(<Harness>{() => <DateTimeInput aria-label="Date" defaultValue="2026-03-30" locale="en" type="date"/>}</Harness>);
        await openPopover();
        await openCalendar();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
        expect(getPopover()).toBeVisible();
        await waitFor(() => expect(screen.getByRole('textbox', { name: 'Date' })).toHaveFocus());
        await userEvent.keyboard('{Escape}');
        await expectClosed();
    });
});

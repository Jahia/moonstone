import { render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { userEvent } from 'vitest/browser';

import { Popover } from './index';
import { DateTimeInput, Modal } from '~/components';

const Harness = () => {
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    return (
        <>
            <button type="button" onClick={e => setAnchorEl(e.currentTarget)}>Open</button>
            <button type="button">after</button>
            {anchorEl && (
                <Popover anchorEl={anchorEl} title="Columns" onClose={() => setAnchorEl(null)}>
                    <DateTimeInput aria-label="Date" locale="en" type="date"/>
                    <button type="button">Last</button>
                </Popover>
            )}
        </>
    );
};

const getTrigger = () => screen.getByRole('button', { name: 'Open' });
const getFirst = () => screen.getByRole('textbox', { name: 'Date' });
const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog', { name: 'Columns' })).toBeNull());

const openPopover = async () => {
    await userEvent.click(getTrigger());
    await waitFor(() => expect(getFirst()).toHaveFocus());
};

describe('Popover keyboard', () => {
    it('moves the focus to its first control when it opens', async () => {
        render(<Harness/>);
        await openPopover();
        expect(getFirst()).toHaveFocus();
    });

    it('closes with Escape before the Modal around it and returns the focus', async () => {
        const onOpenChange = vi.fn();
        render(<Modal isOpen aria-label="Settings" onOpenChange={onOpenChange}><Harness/></Modal>);
        // The Modal moves focus into the dialog once open
        await waitFor(() => expect(getTrigger()).toHaveFocus());
        await openPopover();
        await userEvent.keyboard('{Escape}');
        await expectClosed();
        await waitFor(() => expect(getTrigger()).toHaveFocus());
        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('closes with a click outside and leaves the focus on the clicked control', async () => {
        render(<Harness/>);
        await openPopover();
        await userEvent.click(screen.getByRole('button', { name: 'after' }));
        await expectClosed();
        expect(screen.getByRole('button', { name: 'after' })).toHaveFocus();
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
        await userEvent.keyboard('{Shift>}[Tab]{/Shift}');
        await expectClosed();
        expect(getTrigger()).toHaveFocus();
    });

    it('stays open when Escape closes the calendar of its content', async () => {
        render(<Harness/>);
        await openPopover();
        await userEvent.keyboard('{Enter}');
        await screen.findByRole('grid');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
        expect(screen.getByRole('dialog', { name: 'Columns' })).toBeVisible();
    });
});

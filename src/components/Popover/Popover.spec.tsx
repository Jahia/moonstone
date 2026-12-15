import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Popover } from './index';

const onClose = vi.fn();

const renderPopover = () => {
    const anchor = document.createElement('button');
    document.body.append(anchor);
    render(
        <>
            <button type="button">Outside</button>
            <Popover anchor={anchor} title="Columns" onClose={onClose}>
                <input aria-label="Search"/>
            </Popover>
        </>,
    );
};

describe('Popover', () => {
    beforeEach(() => onClose.mockClear());

    it('should render a dialog named by its title', () => {
        renderPopover();
        expect(screen.getByRole('dialog', { name: 'Columns' })).toContainElement(screen.getByRole('textbox', { name: 'Search' }));
    });

    it('should close on Escape with the focus in it', async () => {
        const user = userEvent.setup();
        renderPopover();
        screen.getByRole('textbox', { name: 'Search' }).focus();

        await user.keyboard('{Escape}');
        expect(onClose).toHaveBeenCalledWith('escape');
    });

    it('should close on a click outside', async () => {
        const user = userEvent.setup();
        renderPopover();

        await user.click(screen.getByRole('button', { name: 'Outside' }));
        expect(onClose).toHaveBeenCalledWith('outside');
    });
});

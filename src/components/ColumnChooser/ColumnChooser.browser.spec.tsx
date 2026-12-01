import { render, screen } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { ColumnChooser } from './index';

const columns = [{ key: 'date', label: 'Date' }, { key: 'path', label: 'Path' }];

describe('ColumnChooser keyboard', () => {
    it('closes on Escape and gives the focus back to the button', async () => {
        render(<ColumnChooser columns={columns} value={['date']} onChange={() => undefined}/>);
        await userEvent.click(screen.getByRole('button', { name: 'Choose the columns' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Choose the columns' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Choose the columns' })).toHaveFocus();
    });

    it('closes on Escape with the focus on the button', async () => {
        render(<ColumnChooser columns={columns} value={['date']} onChange={() => undefined}/>);
        await userEvent.click(screen.getByRole('button', { name: 'Choose the columns' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Choose the columns' }).contains(document.activeElement)).toBe(true);
        await userEvent.keyboard('{Shift>}{Tab}{/Shift}');

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Choose the columns' })).toHaveFocus();
    });

    it('leaves the focus where a click outside put it', async () => {
        render(
            // The area is above the button, where the popup does not cover it, and cannot take the focus
            <>
                <div data-testid="outside" style={{ height: 40 }}/>
                <ColumnChooser columns={columns} value={['date']} onChange={() => undefined}/>
            </>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Choose the columns' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Choose the columns' }).contains(document.activeElement)).toBe(true);

        await userEvent.click(screen.getByTestId('outside'));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Choose the columns' })).not.toHaveFocus();
    });
});

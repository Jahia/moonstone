import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { ColumnChooser } from './index';

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: 'Date' },
];

const open = async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Choose the columns' }));
    await waitFor(() => expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement));
};

describe('ColumnChooser', () => {
    it('keeps the focus on the checkbox when its column is shown or hidden', async () => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name']}/>);
        await open();
        screen.getByRole('checkbox', { name: 'Author' }).focus();
        await userEvent.keyboard(' ');
        expect(screen.getByRole('checkbox', { name: 'Author', checked: true })).toHaveFocus();
        await userEvent.keyboard(' ');
        expect(screen.getByRole('checkbox', { name: 'Author', checked: false })).toHaveFocus();
    });
});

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
const pressEnter = async (name: string) => {
    screen.getByRole('button', { name }).focus();
    await userEvent.keyboard('{Enter}');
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

    it('gives the focus to the other arrow when the pressed one becomes disabled', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await pressEnter('Move Name down');
        expect(screen.getByRole('button', { name: 'Move Name down' })).toHaveFocus();
        await pressEnter('Move Name down');
        expect(screen.getByRole('button', { name: 'Move Name up' })).toHaveFocus();
    });

    it('moves a column with its handle', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        const [first, , last] = screen.getAllByRole('listitem');
        await userEvent.dragAndDrop(last.querySelector('[draggable]'), first);
        expect(onVisibleColumnsChange).toHaveBeenCalledExactlyOnceWith(['date', 'name', 'author']);
    });

    it('gives the focus to the search field when Reset becomes disabled', async () => {
        render(<ColumnChooser columns={columns} resetColumns={['name']}/>);
        await open();
        await pressEnter('Reset');
        expect(screen.getByRole('searchbox')).toHaveFocus();
    });
});

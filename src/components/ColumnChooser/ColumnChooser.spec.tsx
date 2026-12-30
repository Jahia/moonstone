import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ColumnChooser } from './index';

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: 'Date' },
];
const lockedColumns = columns.map(column => ({ ...column, isLocked: column.key === 'date' }));

const press = (name: string) => userEvent.click(screen.getByRole('button', { name }));
const open = () => press('Choose the columns');
const toggle = (name: string) => userEvent.click(screen.getByRole('checkbox', { name }));
const getNames = (list: string) => within(screen.getByRole('list', { name: list })).getAllByRole('listitem').map(item => item.textContent);

describe('ColumnChooser', () => {
    it('should open a popup with the visible and the hidden columns', async () => {
        render(<ColumnChooser columns={columns} data-moonstone="Foo" defaultVisibleColumns={['name', 'date']}/>);
        expect(screen.getByRole('button')).toHaveAttribute('data-moonstone', 'ColumnChooser');
        await open();
        expect(screen.getByRole('dialog', { name: 'Choose the columns' })).toBeInTheDocument();
        expect(getNames('Visible columns')).toEqual(['Name', 'Date']);
        expect(getNames('Hidden columns')).toEqual(['Author']);
    });

    it('should show a checked column after the visible ones, and hide an unchecked one', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name', 'date']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date', 'author']);
        await toggle('Date');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'author']);
        expect(getNames('Hidden columns')).toEqual(['Date']);
    });

    it('should show visibleColumns when controlled', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} visibleColumns={['date', 'name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['date', 'name', 'author']);
        expect(getNames('Visible columns')).toEqual(['Date', 'Name']);
    });

    it('should leave out a visible column that no longer exists', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['status', 'name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Name']);
        await toggle('Date');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date']);
    });

    it('should be disabled with isDisabled or with no column', () => {
        const { rerender } = render(<ColumnChooser isDisabled columns={columns}/>);
        expect(screen.getByRole('button')).toBeDisabled();
        rerender(<ColumnChooser columns={[]}/>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should move a visible column with its arrows, and announce it', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        expect(screen.getByRole('button', { name: 'Move Name up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Date down' })).toBeDisabled();
        await press('Move Name down');
        expect(getNames('Visible columns')).toEqual(['Author', 'Name', 'Date']);
        expect(screen.getByRole('status')).toHaveTextContent('Name moved to position 2');
        await toggle('Name');
        expect(screen.queryByRole('button', { name: 'Move Name up' })).not.toBeInTheDocument();
    });

    it('should keep a locked column first, and disable its controls', async () => {
        render(<ColumnChooser columns={lockedColumns}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Date', 'Name', 'Author']);
        expect(screen.getByRole('checkbox', { name: 'Date' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Date down' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Name up' })).toBeDisabled();
    });

    it('should show a locked column that the visible columns leave out, and give it with the next change', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={lockedColumns} defaultVisibleColumns={['name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Date', 'Name']);
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['date', 'name', 'author']);
    });

    it('should show the columns that match the search, whatever the case and the accents', async () => {
        render(<ColumnChooser columns={[...columns, { key: 'owner', label: 'Propriété' }]} defaultVisibleColumns={['name']}/>);
        await open();
        await userEvent.type(screen.getByRole('searchbox', { name: 'Search columns' }), 'PROPRIETE');
        expect(screen.getAllByRole('listitem')).toHaveLength(1);
        expect(getNames('Hidden columns')).toEqual(['Propriété']);
        await userEvent.clear(screen.getByRole('searchbox'));
        expect(screen.getAllByRole('listitem')).toHaveLength(4);
    });

    it('should say when no column matches the search', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await userEvent.type(screen.getByRole('searchbox'), 'size');
        expect(screen.getByRole('status')).toHaveTextContent('No column matches the search');
    });

    it('should let the user check the columns during a search, and not move them', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await userEvent.type(screen.getByRole('searchbox'), 'auth');
        expect(screen.getByRole('button', { name: 'Move Author up' })).toBeDisabled();
        await toggle('Author');
        expect(getNames('Hidden columns')).toEqual(['Author']);
    });

    it('should reset the columns, then disable the Reset button', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['date']} resetColumns={['name', 'author']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await press('Reset');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'author']);
        expect(getNames('Visible columns')).toEqual(['Name', 'Author']);
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();
    });

    it('should reset the columns to the locked ones first', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={lockedColumns} defaultVisibleColumns={[]} resetColumns={['name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await press('Reset');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['date', 'name']);
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();
    });

    it('should list the hidden columns by group, then the ones with no group', async () => {
        render(
            <ColumnChooser
                columns={[{ key: 'date', label: 'Date' }, { key: 'author', label: 'Author', group: 'article' }]}
                defaultVisibleColumns={[]}
                groups={[{ key: 'article', label: 'Article fields' }]}
            />,
        );
        await open();
        expect(screen.getAllByRole('listitem').map(item => item.textContent)).toEqual(['Author', 'Date']);
        expect(getNames('Article fields')).toEqual(['Author']);
        expect(getNames('Hidden columns')).toEqual(['Date']);
        await toggle('Author');
        expect(screen.queryByText('Article fields')).not.toBeInTheDocument();
        await toggle('Author');
        expect(getNames('Article fields')).toEqual(['Author']);
    });

    it('should list a column with an unknown group in the hidden columns, and warn', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        render(<ColumnChooser columns={[{ key: 'author', label: 'Author', group: 'news' as never }]} defaultVisibleColumns={[]}/>);
        await open();
        expect(getNames('Hidden columns')).toEqual(['Author']);
        expect(warn).toHaveBeenCalledTimes(1);
        warn.mockRestore();
    });
});

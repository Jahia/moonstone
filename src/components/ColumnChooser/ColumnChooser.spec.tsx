import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { ColumnChooser } from './index';

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: 'Date' },
];

const open = () => userEvent.setup().click(screen.getByRole('button', { name: 'Choose the columns' }));
const toggle = (name: string) => userEvent.setup().click(screen.getByRole('checkbox', { name }));
const getNames = (list: string) => within(screen.getByRole('list', { name: list })).getAllByRole('listitem').map(item => item.textContent);

describe('ColumnChooser', () => {
    it('should be a button named after its text, with additional attributes and className', () => {
        render(<ColumnChooser className="test-className" columns={columns} data-custom="test" data-moonstone="Foo"/>);
        const button = screen.getByRole('button', { name: 'Choose the columns' });
        expect(button).toHaveClass('test-className');
        expect(button).toHaveAttribute('data-custom', 'test');
        expect(button).toHaveAttribute('data-moonstone', 'ColumnChooser');
        expect(button).toHaveAttribute('aria-expanded', 'false');
    });

    it('should list the visible and the hidden columns in a popup', async () => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name', 'date']}/>);
        await open();
        expect(screen.getByRole('dialog', { name: 'Choose the columns' })).toBeInTheDocument();
        expect(getNames('Visible columns')).toEqual(['Name', 'Date']);
        expect(getNames('Hidden columns')).toEqual(['Author']);
        expect(screen.getByRole('checkbox', { name: 'Name' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Author' })).not.toBeChecked();
    });

    it('should not show the title of a group with no column', async () => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={[]}/>);
        await open();
        expect(screen.queryByText('Visible columns')).not.toBeInTheDocument();
        expect(screen.getByText('Hidden columns')).toBeInTheDocument();
    });

    it('should show a checked column after the visible ones', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name', 'date']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date', 'author']);
        expect(getNames('Visible columns')).toEqual(['Name', 'Date', 'Author']);
    });

    it('should hide an unchecked column', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name', 'date']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await toggle('Date');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name']);
        expect(getNames('Hidden columns')).toEqual(['Author', 'Date']);
    });

    it('should give an empty list when every column is unchecked', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await toggle('Name');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith([]);
        expect(getNames('Hidden columns')).toEqual(['Name', 'Author', 'Date']);
    });

    it('should show every column by default', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Name', 'Author', 'Date']);
    });

    it('should follow visibleColumns when controlled', async () => {
        const ControlledChooser = () => {
            const [visibleColumns, setVisibleColumns] = useState(['date', 'name']);
            return <ColumnChooser columns={columns} visibleColumns={visibleColumns} onVisibleColumnsChange={keys => setVisibleColumns(keys.slice(1))}/>;
        };
        render(<ControlledChooser/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Date', 'Name']);
        await toggle('Author');
        expect(getNames('Visible columns')).toEqual(['Name', 'Author']);
    });

    it('should leave out a visible column that no longer exists', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['status', 'name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Name']);
        await toggle('Date');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date']);
    });

    it('should show only the first of the columns with the same key, and warn', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        render(<ColumnChooser columns={[...columns, { key: 'name', label: 'Title' }]}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Name', 'Author', 'Date']);
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('ColumnChooser: give each column a unique key'));
        warn.mockRestore();
    });

    it('should disable its button with isDisabled or with no column', () => {
        const { rerender } = render(<ColumnChooser isDisabled columns={columns}/>);
        expect(screen.getByRole('button')).toBeDisabled();
        rerender(<ColumnChooser columns={[]}/>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('should use the texts of i18n', async () => {
        render(
            <ColumnChooser
                columns={columns}
                defaultVisibleColumns={['name']}
                i18n={{ openButton: 'Choisir les colonnes', visibleGroupLabel: 'Colonnes visibles', hiddenGroupLabel: 'Colonnes masquées' }}
            />,
        );
        await userEvent.setup().click(screen.getByRole('button', { name: 'Choisir les colonnes' }));
        expect(screen.getByRole('dialog', { name: 'Choisir les colonnes' })).toBeInTheDocument();
        expect(getNames('Colonnes visibles')).toEqual(['Name']);
        expect(getNames('Colonnes masquées')).toEqual(['Author', 'Date']);
    });

    it('should call the onClick of the consumer, which can keep the popup closed', async () => {
        render(<ColumnChooser columns={columns} onClick={e => e.preventDefault()}/>);
        await open();
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
});

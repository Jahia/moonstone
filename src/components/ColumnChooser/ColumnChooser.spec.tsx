import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { ColumnChooser } from './index';

const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: 'Date' },
];

const lockedColumns = [
    ...columns.slice(0, 2),
    { key: 'date', label: 'Date', isLocked: true },
    { key: 'status', label: 'Status', isLocked: true },
];

const groups = [
    { key: 'news', label: 'News fields' },
    { key: 'article', label: 'Article fields' },
];

const groupedColumns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author', group: 'article' },
    { key: 'date', label: 'Date' },
    { key: 'teaser', label: 'Teaser', group: 'news' },
];

const open = () => userEvent.setup().click(screen.getByRole('button', { name: 'Choose the columns' }));
const toggle = (name: string) => userEvent.setup().click(screen.getByRole('checkbox', { name }));
const press = (name: string) => userEvent.setup().click(screen.getByRole('button', { name }));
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
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['status', 'name', 'name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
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

    it('should move a column with its arrows and say its new position', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await press('Move Name down');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['author', 'name', 'date']);
        expect(getNames('Visible columns')).toEqual(['Author', 'Name', 'Date']);
        expect(screen.getByRole('status')).toHaveTextContent('Name moved to position 2');
        await press('Move Date up');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['author', 'date', 'name']);
        expect(screen.getByRole('status')).toHaveTextContent('Date moved to position 2');
    });

    it('should disable the up arrow of the first column and the down arrow of the last one', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        expect(screen.getByRole('button', { name: 'Move Name up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Name down' })).toBeEnabled();
        expect(screen.getByRole('button', { name: 'Move Date up' })).toBeEnabled();
        expect(screen.getByRole('button', { name: 'Move Date down' })).toBeDisabled();
    });

    it('should give a hidden column no arrow and no handle', async () => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name']}/>);
        await open();
        const hidden = screen.getByRole('list', { name: 'Hidden columns' });
        expect(within(hidden).queryByRole('button')).not.toBeInTheDocument();
        expect(hidden.querySelector('[draggable]')).toBeNull();
        expect(screen.getByRole('list', { name: 'Visible columns' }).querySelectorAll('[draggable]')).toHaveLength(1);
    });

    it('should show the locked columns first, in the order of columns', async () => {
        render(<ColumnChooser columns={lockedColumns} defaultVisibleColumns={['name', 'status', 'author', 'date']}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Date', 'Status', 'Name', 'Author']);
    });

    it('should disable the checkbox, the arrows and the handle of a locked column', async () => {
        render(<ColumnChooser columns={lockedColumns}/>);
        await open();
        expect(screen.getByRole('checkbox', { name: 'Date' })).toBeDisabled();
        expect(screen.getByRole('checkbox', { name: 'Name' })).toBeEnabled();
        expect(screen.getByRole('button', { name: 'Move Status up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Status down' })).toBeDisabled();
        const handles = screen.getByRole('list', { name: 'Visible columns' }).querySelectorAll('[draggable]');
        expect(Array.from(handles, handle => handle.getAttribute('draggable'))).toEqual(['false', 'false', 'true', 'true']);
    });

    it('should disable the up arrow of the first column that is not locked', async () => {
        render(<ColumnChooser columns={lockedColumns}/>);
        await open();
        expect(screen.getByRole('button', { name: 'Move Name up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Name down' })).toBeEnabled();
        expect(screen.getByRole('button', { name: 'Move Author up' })).toBeEnabled();
    });

    it('should show a locked column that the visible columns leave out, and give it with the next change', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={lockedColumns} visibleColumns={['name']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        expect(getNames('Visible columns')).toEqual(['Date', 'Status', 'Name']);
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['date', 'status', 'name', 'author']);
    });

    it('should show the columns that match the search, whatever the case and the accents, then every column again', async () => {
        const user = userEvent.setup();
        render(<ColumnChooser columns={[...columns, { key: 'owner', label: 'Propriété' }]} defaultVisibleColumns={['name', 'owner']}/>);
        await open();
        const search = screen.getByRole('searchbox', { name: 'Search columns' });
        await user.type(search, 'auth');
        expect(getNames('Hidden columns')).toEqual(['Author']);
        expect(screen.queryByText('Visible columns')).not.toBeInTheDocument();
        await user.clear(search);
        await user.type(search, 'PROPRIETE');
        expect(getNames('Visible columns')).toEqual(['Propriété']);
        expect(screen.queryByText('Hidden columns')).not.toBeInTheDocument();
        await user.click(screen.getByRole('button', { name: 'Reset' }));
        expect(getNames('Visible columns')).toEqual(['Name', 'Propriété']);
        expect(getNames('Hidden columns')).toEqual(['Author', 'Date']);
    });

    it('should say when no column matches the search', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        await userEvent.setup().type(screen.getByRole('searchbox'), 'size');
        expect(screen.getByRole('status')).toHaveTextContent('No column matches the search');
        expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
    });

    it('should let the user show and hide the columns during a search, and not move them', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await userEvent.setup().type(screen.getByRole('searchbox'), 'auth');
        expect(screen.getByRole('button', { name: 'Move Author up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move Author down' })).toBeDisabled();
        expect(screen.getByRole('list').querySelector('[draggable]')).toHaveAttribute('draggable', 'false');
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date']);
        await toggle('Author');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'date', 'author']);
    });

    it('should start with an empty search each time it opens', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await userEvent.setup().type(screen.getByRole('searchbox'), 'auth');
        await open();
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        await open();
        expect(screen.getByRole('searchbox')).toHaveValue('');
        expect(getNames('Visible columns')).toEqual(['Name', 'Author', 'Date']);
    });

    it('should reset the columns, stay open, and disable the button once they are the default ones', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['date']} resetColumns={['name', 'author']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await press('Reset');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'author']);
        expect(getNames('Visible columns')).toEqual(['Name', 'Author']);
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();
        // The same columns in another order are not the default ones
        await press('Move Name down');
        expect(screen.getByRole('button', { name: 'Reset' })).toBeEnabled();
    });

    it('should have no Reset button without resetColumns', async () => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['date']}/>);
        await open();
        expect(screen.queryByRole('button', { name: 'Reset' })).not.toBeInTheDocument();
    });

    it('should reset the columns to the locked ones first', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(
            <ColumnChooser
                columns={lockedColumns.slice(0, 3)}
                defaultVisibleColumns={['date']}
                resetColumns={['name', 'author']}
                onVisibleColumnsChange={onVisibleColumnsChange}
            />,
        );
        await open();
        await press('Reset');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['date', 'name', 'author']);
        expect(screen.getByRole('button', { name: 'Reset' })).toBeDisabled();
    });

    it('should keep the search when the columns are reset', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(
            <ColumnChooser
                columns={columns}
                defaultVisibleColumns={['date']}
                i18n={{ resetButton: 'Colonnes par défaut' }}
                resetColumns={['name', 'author']}
                onVisibleColumnsChange={onVisibleColumnsChange}
            />,
        );
        await open();
        await userEvent.setup().type(screen.getByRole('searchbox'), 'auth');
        await press('Colonnes par défaut');
        expect(onVisibleColumnsChange).toHaveBeenLastCalledWith(['name', 'author']);
        expect(screen.getByRole('searchbox')).toHaveValue('auth');
        expect(getNames('Visible columns')).toEqual(['Author']);
    });

    it('should list the hidden columns by group, in the order of groups, then the ones with no group', async () => {
        render(<ColumnChooser columns={groupedColumns} defaultVisibleColumns={['name']} groups={groups}/>);
        await open();
        expect(screen.getAllByRole('list').map(list => list.textContent)).toEqual(['Name', 'Teaser', 'Author', 'Date']);
        expect(getNames('News fields')).toEqual(['Teaser']);
        expect(getNames('Article fields')).toEqual(['Author']);
        expect(getNames('Hidden columns')).toEqual(['Date']);
    });

    it('should move a column out of its group when it is checked, and back when it is unchecked', async () => {
        render(<ColumnChooser columns={groupedColumns} defaultVisibleColumns={['name']} groups={groups}/>);
        await open();
        await toggle('Author');
        expect(getNames('Visible columns')).toEqual(['Name', 'Author']);
        expect(screen.queryByText('Article fields')).not.toBeInTheDocument();
        await toggle('Author');
        expect(getNames('Visible columns')).toEqual(['Name']);
        expect(getNames('Article fields')).toEqual(['Author']);
    });

    it('should list a column with an unknown group in the hidden columns, and warn', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        // Keys that come from a server are plain strings
        const { rerender } = render(<ColumnChooser columns={groupedColumns} groups={groups}/>);
        expect(warn).not.toHaveBeenCalled();
        rerender(<ColumnChooser columns={groupedColumns} defaultVisibleColumns={['name']} groups={groups.slice(0, 1)}/>);
        expect(warn).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('ColumnChooser: give each column the key of one of the groups'));
        await open();
        await toggle('Author');
        expect(getNames('Hidden columns')).toEqual(['Author']);
        warn.mockRestore();
    });

    it('should show a match of the search under the title of its group', async () => {
        render(<ColumnChooser columns={groupedColumns} defaultVisibleColumns={['name']} groups={groups}/>);
        await open();
        await userEvent.setup().type(screen.getByRole('searchbox'), 'auth');
        expect(screen.getAllByRole('list')).toHaveLength(1);
        expect(getNames('Article fields')).toEqual(['Author']);
    });

    it('should use the texts of i18n to search', async () => {
        render(<ColumnChooser columns={columns} i18n={{ searchLabel: 'Chercher une colonne', searchEmptyText: 'Aucune colonne' }}/>);
        await open();
        await userEvent.setup().type(screen.getByRole('searchbox', { name: 'Chercher une colonne' }), 'size');
        expect(screen.getByRole('status')).toHaveTextContent('Aucune colonne');
    });

    it('should use the texts of i18n to move a column', async () => {
        render(
            <ColumnChooser
                columns={columns}
                i18n={{ moveUpButton: 'Monter {{name}}', moveDownButton: 'Descendre {{name}}', columnMoved: '{{name}} en position {{position}}' }}
            />,
        );
        await open();
        await press('Monter Date');
        await press('Descendre Name');
        expect(screen.getByRole('status')).toHaveTextContent('Name en position 2');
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
});

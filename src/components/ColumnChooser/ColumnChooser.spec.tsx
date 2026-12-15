import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';

import { ColumnChooser } from './index';
import { DataTable, numberColumn, stringColumn } from '~/components/DataTable';

import type { ColumnChooserProps } from './index';

const columns = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'date', label: 'Date' },
    { key: 'user', label: 'User' },
    { key: 'path', label: 'Path' },
];

// The value belongs to the consumer, as in a product
const TestChooser = ({ onChange, initialValue = ['name', 'date', 'user'], ...props }: Partial<ColumnChooserProps> & { initialValue?: string[] }) => {
    const [value, setValue] = useState(initialValue);
    return (
        <ColumnChooser
            columns={columns}
            value={value}
            onChange={(next) => {
                setValue(next);
                onChange?.(next);
            }}
            {...props}
        />
    );
};

const open = async (user: ReturnType<typeof userEvent.setup>) => {
    await user.click(screen.getByRole('button', { name: 'Choose the columns' }));
    return screen.getByRole('dialog', { name: 'Choose the columns' });
};

describe('ColumnChooser', () => {
    it('should display additional attributes on its button, and name itself after them', () => {
        render(<TestChooser data-custom="test" data-moonstone="Foo"/>);
        const button = screen.getByRole('button', { name: 'Choose the columns' });
        expect(button).toHaveAttribute('data-custom', 'test');
        expect(button).toHaveAttribute('data-moonstone', 'ColumnChooser');
    });

    it('should list the visible and the hidden columns', async () => {
        const user = userEvent.setup();
        render(<TestChooser/>);
        await open(user);

        expect(within(screen.getByRole('group', { name: 'Visible columns' })).getAllByRole('checkbox')).toHaveLength(3);
        expect(within(screen.getByRole('group', { name: 'Hidden columns' })).getByRole('checkbox', { name: 'Path' })).not.toBeChecked();
    });

    it('should show a hidden column, in the order of the columns, and keep the focus on it', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser initialValue={['name', 'path']} onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'Date' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'date', 'path']);
        // Case 7 of the issue: the column moves to the visible columns
        const date = within(screen.getByRole('group', { name: 'Visible columns' })).getByRole('checkbox', { name: 'Date' });
        expect(date).toBeChecked();
        expect(date).toHaveFocus();
    });

    it('should hide a visible column and keep the focus on its checkbox', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'User' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'date']);
        expect(screen.getByRole('checkbox', { name: 'User' })).not.toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'User' })).toHaveFocus();
    });

    it('should list the visible columns in the order of the value', async () => {
        const user = userEvent.setup();
        render(<TestChooser initialValue={['name', 'user', 'date']}/>);
        await open(user);

        const visible = within(screen.getByRole('group', { name: 'Visible columns' })).getAllByRole('checkbox');
        expect(visible.map(checkbox => checkbox.getAttribute('value'))).toEqual(['name', 'user', 'date']);
    });

    it('should keep the order of the value, and show a column again after the closest visible column before it in columns', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser initialValue={['name', 'user', 'date']} onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'Path' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'user', 'path', 'date']);

        await user.click(screen.getByRole('checkbox', { name: 'User' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'path', 'date']);
    });

    it('should put a locked column that the value leaves out at its place in columns', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser initialValue={['user', 'date']} onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'Path' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'user', 'path', 'date']);
    });

    it('should keep the keys of the value that are not in columns', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser initialValue={['name', 'actions', 'date']} onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'User' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'actions', 'date', 'user']);
    });

    it('should call the onClick and the onKeyDown of the consumer on its button', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        const onKeyDown = vi.fn();
        render(<TestChooser onClick={onClick} onKeyDown={onKeyDown}/>);
        screen.getByRole('button', { name: 'Choose the columns' }).focus();
        await user.keyboard('a');
        expect(onKeyDown).toHaveBeenCalledWith(expect.objectContaining({ key: 'a' }));

        await open(user);
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should call an action at the foot of the popup, and stay open', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(<TestChooser actions={[{ key: 'reset', label: 'Show the default columns', onClick }]}/>);
        const dialog = await open(user);

        await user.click(within(dialog).getByRole('button', { name: 'Show the default columns' }));
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('dialog', { name: 'Choose the columns' })).toBeInTheDocument();
    });

    it('should keep a locked column visible when the value leaves it out, with a disabled checkbox', async () => {
        const user = userEvent.setup();
        render(<TestChooser initialValue={['date']}/>);
        await open(user);

        expect(screen.getByRole('checkbox', { name: 'Name' })).toBeChecked();
        expect(screen.getByRole('checkbox', { name: 'Name' })).toBeDisabled();
    });

    it('should filter the columns with the search, and say when none matches', async () => {
        const user = userEvent.setup();
        render(<TestChooser/>);
        await open(user);

        await user.type(screen.getByRole('searchbox', { name: 'Search columns' }), 'pa');
        expect(screen.getAllByRole('checkbox')).toHaveLength(1);
        expect(screen.queryByRole('group', { name: 'Visible columns' })).not.toBeInTheDocument();

        await user.type(screen.getByRole('searchbox', { name: 'Search columns' }), 'zzz');
        expect(screen.getByRole('status')).toHaveTextContent('No column matches the search');
    });

    it('should disable its button with isDisabled', () => {
        render(<TestChooser isDisabled/>);
        expect(screen.getByRole('button', { name: 'Choose the columns' })).toBeDisabled();
    });

    it('should take its labels from i18n', async () => {
        const user = userEvent.setup();
        render(<TestChooser i18n={{ buttonLabel: 'Choisir les colonnes', visibleColumns: 'Colonnes visibles' }}/>);

        await user.click(screen.getByRole('button', { name: 'Choisir les colonnes' }));
        expect(screen.getByRole('dialog', { name: 'Choisir les colonnes' })).toBeInTheDocument();
        expect(screen.getByRole('group', { name: 'Colonnes visibles' })).toBeInTheDocument();
    });
});

const groups = [{ key: 'type', label: 'Type fields' }, { key: 'common', label: 'Common fields' }];
const groupedColumns = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'headline', label: 'Headline', group: 'type' },
    { key: 'teaser', label: 'Teaser', group: 'type' },
    { key: 'modified', label: 'Modified', group: 'common' },
    { key: 'path', label: 'Path' },
    { key: 'uuid', label: 'UUID', group: 'unknown' },
];

const sectionNames = () => screen.getAllByRole('group').map(group => group.getAttribute('aria-labelledby') && document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent);
const visibleKeys = () => within(screen.getByRole('group', { name: 'Visible columns' })).getAllByRole('checkbox').map(checkbox => checkbox.getAttribute('value'));

describe('ColumnChooser groups', () => {
    it('should list the hidden columns in their groups, in the order of groups, then the hidden columns with no known group', async () => {
        const user = userEvent.setup();
        render(<TestChooser columns={groupedColumns} groups={groups} initialValue={['name', 'teaser']}/>);
        await open(user);

        expect(sectionNames()).toEqual(['Visible columns', 'Type fields', 'Common fields', 'Hidden columns']);
        expect(within(screen.getByRole('group', { name: 'Type fields' })).getAllByRole('checkbox').map(checkbox => checkbox.getAttribute('value'))).toEqual(['headline']);
        expect(within(screen.getByRole('group', { name: 'Hidden columns' })).getAllByRole('checkbox').map(checkbox => checkbox.getAttribute('value'))).toEqual(['path', 'uuid']);
    });

    it('should take any number of groups', async () => {
        const user = userEvent.setup();
        const manyGroups = Array.from({ length: 5 }, (_, index) => ({ key: `g${index}`, label: `Group ${index}` }));
        const manyColumns = manyGroups.map(group => ({ key: group.key, label: `Column of ${group.label}`, group: group.key }));
        render(<TestChooser columns={manyColumns} groups={manyGroups} initialValue={[]}/>);
        await open(user);

        expect(sectionNames()).toEqual(manyGroups.map(group => group.label));
    });

    it('should put a hidden column back in its group', async () => {
        const user = userEvent.setup();
        render(<TestChooser columns={groupedColumns} groups={groups} initialValue={['name', 'headline']}/>);
        await open(user);

        await user.click(screen.getByRole('checkbox', { name: 'Headline' }));
        expect(within(screen.getByRole('group', { name: 'Type fields' })).getByRole('checkbox', { name: 'Headline' })).not.toBeChecked();
    });
});

describe('ColumnChooser order', () => {
    it('should move a column down and up with its buttons, keep the focus on the button, and announce the move', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('button', { name: 'Move Date down' }));
        expect(onChange).toHaveBeenLastCalledWith(['name', 'user', 'date']);
        expect(visibleKeys()).toEqual(['name', 'user', 'date']);
        expect(screen.getByRole('status')).toHaveTextContent('Date moved to position 3');

        await user.click(screen.getByRole('button', { name: 'Move User up' }));
        expect(onChange).toHaveBeenLastCalledWith(['user', 'name', 'date']);
        // The up button of the first column is disabled, so the focus goes to its down button
        expect(screen.getByRole('button', { name: 'Move User up' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Move User down' })).toHaveFocus();
    });

    it('should keep the keys of the value that are not in columns at their place when a column moves', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser initialValue={['name', 'actions', 'date']} onChange={onChange}/>);
        await open(user);

        await user.click(screen.getByRole('button', { name: 'Move Date up' }));
        expect(onChange).toHaveBeenLastCalledWith(['date', 'actions', 'name']);
    });

    it('should move a column that the user drags onto another', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(<TestChooser onChange={onChange}/>);
        await open(user);

        const rows = within(screen.getByRole('group', { name: 'Visible columns' })).getAllByRole('listitem');
        const dataTransfer = { setData: vi.fn(), setDragImage: vi.fn(), effectAllowed: '' };
        // jsdom has no layout, so the drop goes after the row under the pointer
        fireEvent.dragStart(rows[0].querySelector('[draggable]')!, { dataTransfer });
        fireEvent.dragOver(rows[2], { dataTransfer });
        fireEvent.drop(rows[2], { dataTransfer });
        expect(onChange).toHaveBeenLastCalledWith(['date', 'user', 'name']);
    });

    it('should not offer to move the columns while the search filters them', async () => {
        const user = userEvent.setup();
        render(<TestChooser/>);
        await open(user);

        await user.type(screen.getByRole('searchbox', { name: 'Search columns' }), 'a');
        expect(screen.queryByRole('button', { name: /^Move/ })).not.toBeInTheDocument();
    });

    it('should take the texts of the move from i18n', async () => {
        const user = userEvent.setup();
        render(<TestChooser i18n={{ moveUp: 'Monter {{name}}', moveDown: 'Descendre {{name}}', columnMoved: '{{name}} en position {{position}}' }}/>);
        await open(user);

        await user.click(screen.getByRole('button', { name: 'Descendre Name' }));
        expect(screen.getByRole('button', { name: 'Monter Name' })).toBeInTheDocument();
        expect(screen.getByRole('status')).toHaveTextContent('Name en position 2');
    });
});

type Person = { id: string; name: string; age: number };

const people: Person[] = [
    { id: '1', name: 'Alice', age: 30 },
    { id: '2', name: 'Bob', age: 25 },
    { id: '3', name: 'Charlie', age: 35 },
];

const peopleColumns = [
    { key: 'name', label: 'Name', ...stringColumn((row: Person) => row.name) },
    { key: 'age', label: 'Age', ...numberColumn((row: Person) => row.age) },
] as const;

// The assembly of a product: the chooser gives the keys, and the table gets the columns of these keys
const PeopleTable = () => {
    const [visible, setVisible] = useState(['name', 'age']);
    return (
        <>
            <ColumnChooser columns={peopleColumns} value={visible} onChange={setVisible}/>
            <DataTable
                enableSorting
                columns={peopleColumns.filter(column => visible.includes(column.key))}
                data={people}
                defaultSortBy="age"
                defaultSortDirection="descending"
                primaryKey="id"
            />
        </>
    );
};

const names = () => screen.getAllByRole('row').slice(1).map(row => within(row).getAllByRole('cell')[0].textContent);

describe('ColumnChooser with a DataTable', () => {
    it('should hide and show a column of the table', async () => {
        const user = userEvent.setup();
        render(<PeopleTable/>);
        expect(screen.getByRole('columnheader', { name: /Age/ })).toBeInTheDocument();

        await open(user);
        await user.click(screen.getByRole('checkbox', { name: 'Age' }));
        expect(screen.queryByRole('columnheader', { name: /Age/ })).not.toBeInTheDocument();
        expect(screen.getByRole('columnheader', { name: /Name/ })).toBeInTheDocument();

        await user.click(screen.getByRole('checkbox', { name: 'Age' }));
        expect(screen.getByRole('columnheader', { name: /Age/ })).toBeInTheDocument();
    });

    it('should keep the rows of the table when the sorted column is hidden', async () => {
        const user = userEvent.setup();
        const error = vi.spyOn(console, 'error');
        render(<PeopleTable/>);
        expect(names()).toEqual(['Charlie', 'Alice', 'Bob']);

        await open(user);
        await user.click(screen.getByRole('checkbox', { name: 'Age' }));
        // The table keeps the order of its sort, and reports no error
        expect(names()).toEqual(['Charlie', 'Alice', 'Bob']);
        expect(error).not.toHaveBeenCalled();
    });
});

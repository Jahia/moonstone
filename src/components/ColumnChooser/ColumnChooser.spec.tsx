import { render, screen, within } from '@testing-library/react';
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

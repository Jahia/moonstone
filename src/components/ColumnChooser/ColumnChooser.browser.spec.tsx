import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { userEvent } from 'vitest/browser';

import { ColumnChooser } from './index';

import '~/tokens/colors/colors.scss';

const longLabel = 'Date and time of the last login of the user on this site';
const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: longLabel },
];

const getButton = () => screen.getByRole('button', { name: 'Choose the columns' });
const getCheckbox = (name: string) => screen.getByRole('checkbox', { name });

const getRow = (name: string) => getCheckbox(name).closest('li');
const getHandle = (name: string) => getRow(name).querySelector('[draggable="true"]');
const getOrder = () => screen.getAllByRole('checkbox', { checked: true }).map(checkbox => checkbox.closest('li').textContent);

// The popup gives the focus to its search field
const open = async () => {
    getButton().focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
};

describe('ColumnChooser', () => {
    it('shows its name in a tooltip', async () => {
        render(<ColumnChooser columns={columns}/>);
        await userEvent.hover(getButton());
        expect(await screen.findByRole('tooltip')).toHaveTextContent('Choose the columns');
    });

    it('shows a name that is cut in a tooltip', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await userEvent.hover(screen.getByText('Author'));
        expect(screen.queryByRole('tooltip')).toBeNull();
        getCheckbox(longLabel).focus();
        expect(await screen.findByRole('tooltip')).toHaveTextContent(longLabel);
    });

    it('scrolls a long list inside the popup', async () => {
        render(<ColumnChooser columns={Array.from({ length: 60 }, (_, index) => ({ key: `${index}`, label: `Column ${index}` }))} resetColumns={[]}/>);
        await open();
        const last = getCheckbox('Column 59');
        expect(last.getBoundingClientRect().top).toBeGreaterThan(window.innerHeight);
        expect(screen.getByRole('button', { name: 'Reset' }).getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
        last.focus();
        expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
        expect(screen.getByText('Choose the columns')).toBeVisible();
        expect(screen.getByText('Choose the columns').getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
        expect(screen.getByRole('searchbox').getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
        expect(screen.getByRole('button', { name: 'Reset' }).getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
    });
});

describe('ColumnChooser drag', () => {
    const shortColumns = [...columns.slice(0, 2), { key: 'date', label: 'Date' }, { key: 'status', label: 'Status' }];

    it('moves a column dropped above another one', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={shortColumns} defaultVisibleColumns={['name', 'author', 'date']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await userEvent.dragAndDrop(getHandle('Date'), getRow('Name'), { targetPosition: { x: 60, y: 4 } });
        expect(onVisibleColumnsChange).toHaveBeenCalledExactlyOnceWith(['date', 'name', 'author']);
        expect(getOrder()).toEqual(['Date', 'Name', 'Author']);
    });

    it('moves a column dropped below another one', async () => {
        render(<ColumnChooser columns={shortColumns}/>);
        await open();
        await userEvent.dragAndDrop(getHandle('Name'), getRow('Date'), { targetPosition: { x: 60, y: 28 } });
        expect(getOrder()).toEqual(['Author', 'Date', 'Name', 'Status']);
    });

    it('does not move a column above a locked one', async () => {
        render(<ColumnChooser columns={shortColumns.map(column => ({ ...column, isLocked: column.key === 'date' }))}/>);
        await open();
        await userEvent.dragAndDrop(getHandle('Author'), getRow('Date'), { targetPosition: { x: 60, y: 4 } });
        expect(getOrder()).toEqual(['Date', 'Name', 'Author', 'Status']);
        await userEvent.dragAndDrop(getHandle('Author'), getRow('Date'), { targetPosition: { x: 60, y: 28 } });
        expect(getOrder()).toEqual(['Date', 'Author', 'Name', 'Status']);
    });

    it('stays open and changes nothing when a column is dropped outside the visible columns', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={shortColumns} defaultVisibleColumns={['name', 'author', 'date']} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        await userEvent.dragAndDrop(getHandle('Name'), getRow('Status'));
        expect(onVisibleColumnsChange).not.toHaveBeenCalled();
        expect(screen.getByRole('dialog')).toBeVisible();
    });

    it('shows a line where the column lands, until the drag is cancelled', async () => {
        const onVisibleColumnsChange = vi.fn();
        render(<ColumnChooser columns={shortColumns} onVisibleColumnsChange={onVisibleColumnsChange}/>);
        await open();
        const row = getRow('Name');
        const handle = getHandle('Date');
        const dataTransfer = new DataTransfer();
        expect(getComputedStyle(row).boxShadow).toBe('none');
        fireEvent.dragStart(handle, { dataTransfer });
        fireEvent.dragOver(row, { dataTransfer, clientY: row.getBoundingClientRect().top + 4 });
        expect(getComputedStyle(row).boxShadow).toContain('0px 2px 0px 0px inset');
        // What the browser sends when Escape cancels a drag
        fireEvent.dragEnd(handle, { dataTransfer });
        expect(getComputedStyle(row).boxShadow).toBe('none');
        expect(onVisibleColumnsChange).not.toHaveBeenCalled();
        expect(screen.getByRole('dialog')).toBeVisible();
    });
});

describe('ColumnChooser keyboard', () => {
    it('reaches a long list of locked columns with Tab, to scroll it', async () => {
        render(<ColumnChooser columns={Array.from({ length: 60 }, (_, index) => ({ key: `${index}`, label: `Column ${index}`, isLocked: true }))}/>);
        getButton().focus();
        await userEvent.keyboard('{Enter}');
        await waitFor(() => expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement));
        await userEvent.keyboard('{Tab}');
        expect(document.activeElement).toContainElement(screen.getByRole('list'));
        expect(screen.getByRole('dialog')).not.toHaveFocus();
    });

    it('keeps the focus on the checkbox when the screen disables the button and applies the change later', async () => {
        const SavingChooser = () => {
            const [visibleColumns, setVisibleColumns] = useState(['name']);
            const [isSaving, setIsSaving] = useState(false);
            const save = (keys: string[]) => {
                setIsSaving(true);
                setTimeout(() => {
                    setVisibleColumns(keys);
                    setIsSaving(false);
                }, 50);
            };
            return <ColumnChooser isDisabled={isSaving} columns={columns} visibleColumns={visibleColumns} onVisibleColumnsChange={save}/>;
        };
        render(<SavingChooser/>);
        await open();
        getCheckbox('Author').focus();
        await userEvent.keyboard(' ');
        await waitFor(() => expect(getCheckbox('Author')).toBeChecked());
        expect(getCheckbox('Author')).toHaveFocus();
        // The arrow that takes the focus before the end of the save goes away with it
        await userEvent.keyboard(' ');
        screen.getByRole('button', { name: 'Move Author up' }).focus();
        await waitFor(() => expect(getCheckbox('Author')).not.toBeChecked());
        expect(getCheckbox('Author')).toHaveFocus();
    });

    it.each(['Author', longLabel])('keeps the focus on the checkbox of "%s" when it changes group', async (name) => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['name']}/>);
        await open();
        getCheckbox(name).focus();
        await userEvent.keyboard(' ');
        expect(getCheckbox(name)).toBeChecked();
        expect(getCheckbox(name)).toHaveFocus();
        await userEvent.keyboard(' ');
        expect(getCheckbox(name)).not.toBeChecked();
        expect(getCheckbox(name)).toHaveFocus();
    });

    it.each(['', 'size'])('gives the focus to the search field when Reset becomes disabled, with the search "%s"', async (search) => {
        render(<ColumnChooser columns={columns} defaultVisibleColumns={['date']} i18n={{ resetButton: 'Default columns' }} resetColumns={['name']}/>);
        await open();
        await userEvent.fill(screen.getByRole('searchbox'), search);
        screen.getByRole('button', { name: 'Default columns' }).focus();
        await userEvent.keyboard('{Enter}');
        expect(screen.getByRole('button', { name: 'Default columns' })).toBeDisabled();
        expect(screen.getByRole('searchbox')).toHaveFocus();
    });

    it('keeps the focus on the arrow, or gives it to the other one when it becomes disabled', async () => {
        render(<ColumnChooser columns={[...columns.slice(0, 2), { key: 'date', label: 'Date' }]}/>);
        await open();
        screen.getByRole('button', { name: 'Move Name down' }).focus();
        await userEvent.keyboard('{Enter}');
        expect(screen.getByRole('button', { name: 'Move Name down' })).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        expect(getOrder()).toEqual(['Author', 'Date', 'Name']);
        expect(screen.getByRole('button', { name: 'Move Name up' })).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await userEvent.keyboard('{Enter}');
        expect(getOrder()).toEqual(['Name', 'Author', 'Date']);
        expect(screen.getByRole('button', { name: 'Move Name down' })).toHaveFocus();
    });
});

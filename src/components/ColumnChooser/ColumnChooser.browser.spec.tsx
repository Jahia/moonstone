import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { ColumnChooser } from './index';

const longLabel = 'Date and time of the last login of the user on this site';
const columns = [
    { key: 'name', label: 'Name' },
    { key: 'author', label: 'Author' },
    { key: 'date', label: longLabel },
];

const getButton = () => screen.getByRole('button', { name: 'Choose the columns' });
const getCheckbox = (name: string) => screen.getByRole('checkbox', { name });

// The popup gives the focus to its first checkbox
const open = async () => {
    getButton().focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(screen.getAllByRole('checkbox')[0]).toHaveFocus());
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
        render(<ColumnChooser columns={Array.from({ length: 60 }, (_, index) => ({ key: `${index}`, label: `Column ${index}` }))}/>);
        await open();
        const last = getCheckbox('Column 59');
        expect(last.getBoundingClientRect().top).toBeGreaterThan(window.innerHeight);
        last.focus();
        expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
        expect(screen.getByText('Choose the columns')).toBeVisible();
        expect(screen.getByText('Choose the columns').getBoundingClientRect().top).toBeGreaterThanOrEqual(0);
    });
});

describe('ColumnChooser keyboard', () => {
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

    it('closes with Escape and returns the focus to the button', async () => {
        render(<ColumnChooser columns={columns}/>);
        await open();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(getButton()).toHaveFocus());
        expect(screen.queryByRole('dialog')).toBeNull();
    });
});

import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Filters } from './index';
import { filtersDataGrouped } from '~/data';

import type { FiltersItem } from './index';

type Values = {
    status: string[];
    author: string;
};

const filters: FiltersItem<Values>[] = [
    {
        key: 'status',
        label: 'Status',
        isDisplayedByDefault: true,
        getValueLabels: status => status,
        selector: () => null,
    },
    {
        key: 'author',
        label: 'Author',
        isDisplayedByDefault: true,
        getValueLabels: author => (author ? [author] : []),
        selector: ({ value = '', onChange }) => <input aria-label="Name" value={value} onChange={e => onChange(e.target.value)}/>,
        isValid: author => author !== 'nobody',
    },
];

const defaultValues = { status: ['published', 'modified'] };

const button = (name: string) => screen.getByRole('button', { name });

describe('Filters', () => {
    it('should show the chips with their value, and a filter not displayed by default only with a value', () => {
        const hidden = filters.map(filter => ({ ...filter, isDisplayedByDefault: false })) as FiltersItem<Values>[];
        render(<Filters data-moonstone="Foo" defaultValues={defaultValues} filters={hidden}/>);
        expect(screen.getByRole('toolbar', { name: 'Filters' })).toHaveAttribute('data-moonstone', 'Filters');
        expect(button('Status: published, modified')).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Author' })).not.toBeInTheDocument();
    });

    it('should show the first value and the count of the others from three values', () => {
        render(<Filters defaultValues={{ status: ['published', 'modified', 'new'] }} filters={filters}/>);
        expect(button('Status: published, modified, new')).toHaveTextContent('Status: published+2');
    });

    it('should report every value once on Apply and close the popup', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        render(<Filters defaultValues={{ ...defaultValues, old: 'value' } as Partial<Values>} filters={filters} onValuesChange={onValuesChange}/>);
        await user.click(button('Author'));
        await user.type(within(screen.getByRole('dialog', { name: 'Author' })).getByRole('textbox'), 'Anna');
        expect(onValuesChange).not.toHaveBeenCalled();
        await user.click(button('Apply'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ ...defaultValues, author: 'Anna' });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(button('Author: Anna')).toBeInTheDocument();
    });

    it('should drop the choice on Cancel, and report nothing when Apply changes nothing', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        render(<Filters filters={filters} onValuesChange={onValuesChange}/>);
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'Anna');
        await user.click(button('Cancel'));
        await user.click(button('Author'));
        expect(screen.getByRole('textbox')).toHaveValue('');
        await user.click(button('Apply'));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(onValuesChange).not.toHaveBeenCalled();
    });

    it('should disable Apply and ignore Enter while the value is not valid', async () => {
        const user = userEvent.setup();
        render(<Filters filters={filters}/>);
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'nobody{Enter}');
        expect(button('Apply')).toBeDisabled();
    });

    it('should clear a filter and give the focus to its chip', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        render(<Filters defaultValues={defaultValues} filters={filters} onValuesChange={onValuesChange}/>);
        await user.click(button('Clear the Status filter'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({});
        expect(button('Status')).toHaveFocus();
    });

    it('should keep the values of the consumer when controlled', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        render(<Filters filters={filters} values={defaultValues} onValuesChange={onValuesChange}/>);
        await user.click(button('Clear the Status filter'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({});
        expect(button('Status: published, modified')).toBeInTheDocument();
    });

    it('should disable one filter or all of them', () => {
        const { rerender } = render(<Filters defaultValues={defaultValues} filters={[{ ...filters[0], isDisabled: true } as FiltersItem<Values>, filters[1]]}/>);
        expect(button('Status: published, modified')).toBeDisabled();
        expect(button('Clear the Status filter')).toBeDisabled();
        expect(button('Author')).toBeEnabled();
        rerender(<Filters isDisabled defaultValues={defaultValues} filters={filters}/>);
        expect(button('Author')).toBeDisabled();
        expect(button('Clear all')).toBeDisabled();
    });

    it('should add a filter from the menu, whose filters are in their groups', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        render(<Filters {...filtersDataGrouped} defaultValues={{ status: ['published'] }} onValuesChange={onValuesChange}/>);
        await user.click(button('Add filter'));
        const menu = screen.getByRole('list', { name: 'Add filter' });
        expect(within(menu).getAllByRole('listitem').map(({ textContent }) => textContent)).toEqual(['Dates', 'Date', 'Author']);
        await user.click(within(menu).getByText('Author'));
        await user.type(within(screen.getByRole('dialog', { name: 'Author' })).getByRole('textbox'), 'Anna{Enter}');
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: ['published'], author: 'Anna' });
        expect(button('Author: Anna')).toHaveFocus();
    });

    it('should disable Add filter when every filter is shown', () => {
        render(<Filters {...filtersDataGrouped} defaultValues={{ author: 'Anna', date: '2026-12-30' }}/>);
        expect(button('Add filter')).toBeDisabled();
    });

    it('should clear every filter at once, except a disabled one', async () => {
        const user = userEvent.setup();
        const onValuesChange = vi.fn();
        const withDisabled = [{ ...filters[0], isDisabled: true } as FiltersItem<Values>, filters[1]];
        render(<Filters defaultValues={{ ...defaultValues, author: 'Anna' }} filters={withDisabled} onValuesChange={onValuesChange}/>);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
        await user.click(button('Clear all'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith(defaultValues);
        expect(screen.getByRole('status')).toHaveTextContent('Filters cleared');
        expect(button('Author')).toHaveFocus();
        expect(screen.queryByRole('button', { name: 'Clear all' })).not.toBeInTheDocument();
    });
});

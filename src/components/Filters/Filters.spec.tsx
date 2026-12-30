import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Filters } from './index';

import type { FiltersItem, FiltersProps } from './index';

type Values = {
    status: string[];
    author: string;
    path: string;
};

const filters: FiltersItem<Values>[] = [
    {
        key: 'status',
        label: 'Status',
        isDisplayedByDefault: true,
        getValueLabels: status => status,
        selector: ({ value = [], onChange }) => (
            <input
                aria-label="modified"
                checked={value.includes('modified')}
                type="checkbox"
                onChange={e => onChange(e.target.checked ? [...value, 'modified'] : value.filter(status => status !== 'modified'))}
            />
        ),
    },
    {
        key: 'author',
        label: 'Author',
        isDisplayedByDefault: true,
        getValueLabels: author => (author ? [author] : []),
        selector: ({ value = '', onChange }) => <input aria-label="Name" value={value} onChange={e => onChange(e.target.value)}/>,
        isValid: author => author !== 'nobody',
    },
    {
        key: 'path',
        label: 'Path',
        getValueLabels: path => (path ? [path] : []),
        selector: () => null,
    },
];

const defaultValues = { status: ['published'] };

const setup = (props: Partial<FiltersProps<Values>> = {}) => {
    const onValuesChange = vi.fn();
    render(<Filters {...{ filters, defaultValues, onValuesChange, ...props } as FiltersProps<Values>}/>);
    return { onValuesChange, user: userEvent.setup() };
};

const button = (name: string) => screen.getByRole('button', { name });
const names = () => within(screen.getByRole('toolbar')).getAllByRole('button').map(control => control.getAttribute('aria-label') ?? control.textContent);

describe('Filters', () => {
    it('should show the filters in the order of the configuration, with their value', () => {
        setup({ 'data-moonstone': 'Foo', 'className': 'extra' } as Partial<FiltersProps<Values>>);
        expect(names()).toEqual(['Status: published', 'Clear the Status filter', 'Author']);
        expect(screen.getByRole('toolbar', { name: 'Filters' })).toHaveAttribute('data-moonstone', 'Filters');
        expect(screen.getByRole('toolbar')).toHaveClass('extra');
    });

    it('should show a filter that is not displayed by default only while it has a value', async () => {
        const { user } = setup({ defaultValues: { path: '/home' } });
        expect(names()).toEqual(['Status', 'Author', 'Path: /home', 'Clear the Path filter']);
        await user.click(button('Clear the Path filter'));
        expect(names()).toEqual(['Status', 'Author']);
    });

    it('should list the values of a filter', () => {
        setup({ defaultValues: { status: ['published', 'modified'] } });
        expect(button('Status: published, modified')).toBeInTheDocument();
    });

    it('should open a popup with the field of the filter, Cancel and Apply', async () => {
        const { user } = setup();
        expect(button('Author')).toHaveAttribute('aria-expanded', 'false');
        await user.click(button('Author'));
        const popup = within(screen.getByRole('dialog', { name: 'Author' }));
        expect(popup.getByRole('textbox', { name: 'Name' })).toBeInTheDocument();
        expect(popup.getAllByRole('button').map(({ textContent }) => textContent)).toEqual(['Cancel', 'Apply']);
        expect(button('Author')).toHaveAttribute('aria-expanded', 'true');
    });

    it('should report the values of every filter once, on Apply only', async () => {
        const { onValuesChange, user } = setup();
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'Anna');
        expect(onValuesChange).not.toHaveBeenCalled();
        await user.click(button('Apply'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: ['published'], author: 'Anna' });
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(button('Author: Anna')).toBeInTheDocument();
    });

    it('should report nothing and close when Apply changes nothing', async () => {
        const { onValuesChange, user } = setup();
        await user.click(button('Status: published'));
        await user.click(screen.getByRole('checkbox'));
        await user.click(screen.getByRole('checkbox'));
        await user.click(button('Apply'));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        await user.click(button('Author'));
        await user.click(button('Apply'));
        expect(onValuesChange).not.toHaveBeenCalled();
    });

    it('should clear the filter when Apply is pressed with an empty value', async () => {
        const { onValuesChange, user } = setup({ defaultValues: { status: ['published'], author: 'Anna' } });
        await user.click(button('Author: Anna'));
        await user.clear(screen.getByRole('textbox'));
        await user.click(button('Apply'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: ['published'] });
        expect(button('Author')).toBeInTheDocument();
    });

    it('should disable Apply and ignore Enter while the value is not valid', async () => {
        const { onValuesChange, user } = setup();
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'nobody');
        expect(button('Apply')).toBeDisabled();
        await user.type(screen.getByRole('textbox'), '{Enter}');
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        expect(onValuesChange).not.toHaveBeenCalled();
    });

    it('should show empty chips with no default value', () => {
        setup({ defaultValues: undefined });
        expect(names()).toEqual(['Status', 'Author']);
    });

    it('should keep the values of the consumer until it changes them', async () => {
        const { onValuesChange, user } = setup({ values: { status: ['published'] }, defaultValues: undefined } as Partial<FiltersProps<Values>>);
        await user.click(button('Clear the Status filter'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({});
        expect(button('Status: published')).toBeInTheDocument();
    });

    it('should disable one filter and keep its value', async () => {
        const { onValuesChange, user } = setup({ filters: [{ ...filters[0], isDisabled: true }, filters[1]] as FiltersItem<Values>[] });
        expect(button('Status: published')).toBeDisabled();
        expect(button('Clear the Status filter')).toBeDisabled();
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'Anna{Enter}');
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: ['published'], author: 'Anna' });
    });

    it('should disable every filter', () => {
        setup({ isDisabled: true });
        within(screen.getByRole('toolbar')).getAllByRole('button').forEach(control => expect(control).toBeDisabled());
    });

    it('should leave out the value of a filter that does not exist', async () => {
        const { onValuesChange, user } = setup({ defaultValues: { status: ['published'], old: 'value' } as Partial<Values> });
        expect(names()).toEqual(['Status: published', 'Clear the Status filter', 'Author']);
        await user.click(button('Author'));
        await user.type(screen.getByRole('textbox'), 'Anna{Enter}');
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: ['published'], author: 'Anna' });
    });

    it('should show only the first filter of a key and warn', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        setup({ filters: [...filters, { ...filters[1], label: 'Writer' } as FiltersItem<Values>] });
        expect(names()).toEqual(['Status: published', 'Clear the Status filter', 'Author']);
        expect(warn).toHaveBeenCalledExactlyOnceWith('Filters: several filters have the key "author", only the first one is shown');
        warn.mockRestore();
    });

    it('should use the texts of the consumer', async () => {
        const { user } = setup({
            i18n: {
                toolbarLabel: 'Filtres',
                filledFilter: '{{name}} : {{value}}',
                clearFilterButton: 'Effacer le filtre {{name}}',
                applyButton: 'Appliquer',
                cancelButton: 'Annuler',
            },
        });
        expect(screen.getByRole('toolbar', { name: 'Filtres' })).toBeInTheDocument();
        expect(names()).toEqual(['Status : published', 'Effacer le filtre Status', 'Author']);
        await user.click(button('Author'));
        expect(button('Appliquer')).toBeInTheDocument();
        expect(button('Annuler')).toBeInTheDocument();
    });

    it('should treat null as no value', async () => {
        const date = {
            key: 'date',
            label: 'Date',
            isDisplayedByDefault: true,
            getValueLabels: (value: Date) => [value.toISOString()],
            selector: ({ onChange }) => <button type="button" onClick={() => onChange(null)}>Empty</button>,
        } as FiltersItem<{ date: Date }>;
        const onValuesChange = vi.fn();
        const user = userEvent.setup();
        render(<Filters defaultValues={{ date: new Date(0) }} filters={[date]} onValuesChange={onValuesChange}/>);
        await user.click(button('Date: 1970-01-01T00:00:00.000Z'));
        await user.click(button('Empty'));
        await user.click(button('Apply'));
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({});
    });

    it('should follow the values of the consumer in an open popup until the user changes the field', async () => {
        const onValuesChange = vi.fn();
        const user = userEvent.setup();
        const { rerender } = render(<Filters filters={filters} values={{ author: 'Anna' }} onValuesChange={onValuesChange}/>);
        await user.click(button('Author: Anna'));
        rerender(<Filters filters={filters} values={{ author: 'Paul' }} onValuesChange={onValuesChange}/>);
        expect(screen.getByRole('textbox')).toHaveValue('Paul');
        await user.click(button('Apply'));
        expect(onValuesChange).not.toHaveBeenCalled();
    });
});

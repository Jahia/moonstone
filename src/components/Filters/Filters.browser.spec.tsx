import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { Filters } from './index';
import { DateTimeInput, Dropdown } from '~/components';
import { isTruncated } from '~/utils/helpers';

import type { FiltersItem } from './index';

type Values = {
    status: string;
    author: string;
    path: string;
};

const longPath = `/sites/${'long-'.repeat(30)}`;

const textFilter = <Key extends keyof Values>(key: Key, label: string, isDisplayedByDefault = true) => ({
    key,
    label,
    isDisplayedByDefault,
    getValueLabels: (value: string) => (value ? [value] : []),
    selector: ({ value = '', onChange }: { value: string; onChange: (value: string) => void }) => (
        <input aria-label={label} value={value} onChange={e => onChange(e.target.value)}/>
    ),
});

const filters: FiltersItem<Values>[] = [textFilter('status', 'Status'), textFilter('author', 'Author'), textFilter('path', 'Path', false)];

const setup = (defaultValues: Partial<Values> = { status: 'published' }, items = filters) => {
    const onValuesChange = vi.fn();
    render(
        <>
            <button type="button">before</button>
            <Filters defaultValues={defaultValues} filters={items} onValuesChange={onValuesChange}/>
            <button type="button">after</button>
        </>,
    );
    return { onValuesChange };
};

const button = (name: string) => screen.getByRole('button', { name });
const expectClosed = () => waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());

// Leaves a tooltip the time to appear. A hidden one has no role
const expectNoTooltip = async () => {
    await new Promise((resolve) => {
        setTimeout(resolve, 100);
    });
    expect(screen.queryByRole('tooltip')).toBeNull();
};

const open = async (name: string, label: string) => {
    await userEvent.click(button(name));
    await waitFor(() => expect(screen.getByRole('textbox', { name: label })).toHaveFocus());
};

describe('Filters', () => {
    it('cuts a long chip and shows its whole text in a tooltip, except while its popup is open', async () => {
        setup({ path: longPath });
        const chip = button(`Path: ${longPath}`);
        expect(isTruncated(screen.getByText(`Path: ${longPath}`))).toBe(true);
        await userEvent.hover(chip);
        expect(await screen.findByRole('tooltip')).toHaveTextContent(`Path: ${longPath}`);
        await open(`Path: ${longPath}`, 'Path');
        await expectNoTooltip();
        await userEvent.hover(button('before'));
        await userEvent.hover(chip);
        await expectNoTooltip();
        await userEvent.keyboard('{Escape}');
        await expectClosed();
        expect(await screen.findByRole('tooltip')).toBeVisible();
    });

    it('shows the tooltip of a chip on keyboard focus', async () => {
        setup();
        button('before').focus();
        await userEvent.keyboard('{Tab}');
        expect(await screen.findByRole('tooltip')).toHaveTextContent('Status: published');
    });

    it('wraps the chips that do not fit on one line', () => {
        render(<div style={{ width: 100 }}><Filters filters={filters}/></div>);
        expect(button('Author').getBoundingClientRect().top).toBeGreaterThanOrEqual(button('Status').getBoundingClientRect().bottom);
    });

    it('returns the focus to the chip after Apply', async () => {
        setup();
        await open('Author', 'Author');
        await userEvent.keyboard('Anna');
        await userEvent.click(button('Apply'));
        await expectClosed();
        await waitFor(() => expect(button('Author: Anna')).toHaveFocus());
    });

    it.each([
        ['Cancel', () => userEvent.click(button('Cancel'))],
        ['Escape', () => userEvent.keyboard('{Escape}')],
        ['a click outside', () => userEvent.click(button('after'))],
        ['another chip', () => userEvent.click(button('Status: published'))],
    ])('loses the choice when the popup closes with %s', async (_name, close) => {
        const { onValuesChange } = setup();
        await open('Author', 'Author');
        await userEvent.keyboard('Anna');
        await close();
        await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Author' })).toBeNull());
        await open('Author', 'Author');
        expect(screen.getByRole('textbox', { name: 'Author' })).toHaveValue('');
        expect(onValuesChange).not.toHaveBeenCalled();
    });

    it('scrolls a long content and keeps Cancel and Apply visible', async () => {
        const tall = { ...filters[1], selector: () => <><input aria-label="Author"/><div style={{ height: 3000 }}/><button type="button">Last</button></> } as FiltersItem<Values>;
        setup({}, [tall]);
        await open('Author', 'Author');
        await userEvent.wheel(screen.getByRole('textbox', { name: 'Author' }), { delta: { y: 3000 } });
        await waitFor(() => expect(button('Last').getBoundingClientRect().bottom).toBeLessThanOrEqual(button('Apply').getBoundingClientRect().top));
        expect(button('Apply').getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
        expect(button('Cancel').getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
        expect(screen.getByRole('dialog').scrollHeight).toBe(screen.getByRole('dialog').clientHeight);
    });

    it('clears a filter at once, closes its popup and moves the focus to its chip', async () => {
        const { onValuesChange } = setup();
        await open('Status: published', 'Status');
        await userEvent.click(button('Clear the Status filter'));
        await expectClosed();
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({});
        expect(button('Status')).toHaveFocus();
    });

    it('moves the focus to another chip when the cleared one leaves', async () => {
        setup({ path: '/home' });
        await userEvent.click(button('Clear the Path filter'));
        expect(button('Status')).toHaveFocus();
    });

    it('keeps the focus in the row when its last chip leaves', async () => {
        setup({ path: '/home' }, [filters[2]]);
        await userEvent.click(button('Clear the Path filter'));
        expect(screen.getByRole('toolbar')).toHaveFocus();
    });

    it('moves the focus to another chip when Apply empties a chip that leaves', async () => {
        setup({ path: 'a' });
        await open('Path: a', 'Path');
        await userEvent.keyboard('{Backspace}');
        await userEvent.keyboard('{Enter}');
        await expectClosed();
        await waitFor(() => expect(button('Status')).toHaveFocus());
    });
});

describe('Filters keyboard', () => {
    it('is one Tab stop, and the arrow keys, Home and End move between its controls', async () => {
        setup();
        button('before').focus();
        await userEvent.keyboard('{Tab}');
        expect(button('Status: published')).toHaveFocus();
        await userEvent.keyboard('{ArrowRight}');
        expect(button('Clear the Status filter')).toHaveFocus();
        await userEvent.keyboard('{End}');
        expect(button('Author')).toHaveFocus();
        await userEvent.keyboard('{ArrowLeft}');
        expect(button('Clear the Status filter')).toHaveFocus();
        await userEvent.keyboard('{Home}');
        expect(button('Status: published')).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(button('after')).toHaveFocus();
    });

    it('applies the value with Enter and returns the focus to the chip', async () => {
        const { onValuesChange } = setup();
        await open('Author', 'Author');
        await userEvent.keyboard('Anna');
        await userEvent.keyboard('{Enter}');
        await expectClosed();
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ status: 'published', author: 'Anna' });
        await waitFor(() => expect(button('Author: Anna')).toHaveFocus());
    });

    it('applies the date typed in a DateTimeInput with Enter, which opens the calendar when nothing changed', async () => {
        const onValuesChange = vi.fn();
        const date: FiltersItem<{ date: string }> = {
            key: 'date',
            label: 'Date',
            isDisplayedByDefault: true,
            getValueLabels: value => [value],
            selector: ({ value, onChange }) => (
                <DateTimeInput
                    aria-label="Date"
                    locale="en"
                    type="date"
                    value={value ?? null}
                    onChange={(_event, next) => onChange(next?.toString())}
                />
            ),
        };
        render(<Filters filters={[date]} onValuesChange={onValuesChange}/>);
        await open('Date', 'Date');
        await userEvent.keyboard('{Enter}');
        await screen.findByRole('grid');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.getByRole('textbox', { name: 'Date' })).toHaveFocus());
        await userEvent.keyboard('3/12/2026');
        await userEvent.keyboard('{Enter}');
        await expectClosed();
        expect(onValuesChange).toHaveBeenCalledExactlyOnceWith({ date: '2026-03-12' });
    });

    it('leaves Enter to the search of a Dropdown', async () => {
        const dropdown = {
            ...filters[1],
            selector: ({ onChange }) => (
                <Dropdown
                    hasSearch
                    aria-label="Authors"
                    data={[{ label: 'Anna', value: 'anna' }]}
                    value=""
                    onChange={(_event, item) => onChange(item.value)}
                />
            ),
        } as FiltersItem<Values>;
        setup({}, [dropdown]);
        await userEvent.click(button('Author'));
        await userEvent.click(screen.getByRole('listbox', { name: 'Authors' }));
        await userEvent.click(screen.getByRole('option', { name: 'Anna' }));
        await userEvent.click(screen.getByRole('listbox', { name: 'Authors' }));
        await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
        await userEvent.keyboard('Anna');
        await userEvent.keyboard('{Enter}');
        expect(screen.getByRole('dialog', { name: 'Author' })).toBeVisible();
    });

    it('moves the focus after the row with Tab past the last control of a popup', async () => {
        setup();
        await open('Author', 'Author');
        button('Apply').focus();
        await userEvent.keyboard('{Tab}');
        await expectClosed();
        expect(button('after')).toHaveFocus();
    });
});

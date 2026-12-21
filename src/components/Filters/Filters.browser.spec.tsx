import { render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { vi } from 'vitest';
import { userEvent } from 'vitest/browser';

import { Filters } from './index';
import { CollectionBar, DateTimeInput, Drawer, Modal, SearchInput } from '~/components';

const renderFilters = () => (
    <Filters
        filters={[
            { key: 'date', label: 'Date', content: <input aria-label="Date"/> },
            { key: 'user', label: 'User', isAddable: true, content: <input aria-label="User"/> },
        ]}
    />
);

describe('Filters keyboard', () => {
    it('closes a popup on Escape and gives the focus back to its chip', async () => {
        render(renderFilters());
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Date' })).toHaveFocus();
    });

    it('closes a popup on Escape with the focus on its chip', async () => {
        render(renderFilters());
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);
        await userEvent.keyboard('{Shift>}{Tab}{/Shift}');
        expect(screen.getByRole('button', { name: 'Date' })).toHaveFocus();

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Date' })).toHaveFocus();
    });

    it('closes a popup on Escape inside a Modal, and leaves the Modal open', async () => {
        const onOpenChange = vi.fn();
        render(<Modal isOpen aria-label="Settings" onOpenChange={onOpenChange}>{renderFilters()}</Modal>);
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog', { name: 'Date' })).not.toBeInTheDocument();
        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('keeps a popup open on Escape held with a modifier', async () => {
        render(renderFilters());
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard('{Control>}{Escape}{/Control}');
        expect(screen.getByRole('dialog', { name: 'Date' })).toBeInTheDocument();
    });

    it('keeps a filled chip on Delete held with a modifier', async () => {
        const onClear = vi.fn();
        render(<Filters filters={[{ key: 'date', label: 'Date', valueLabel: 'Today', content: <input aria-label="Date"/>, onClear }]}/>);
        screen.getByRole('button', { name: /^Date/ }).focus();

        await userEvent.keyboard('{Control>}{Delete}{/Control}');
        expect(onClear).not.toHaveBeenCalled();
    });

    it('tells the filter that its popup closed on Escape, or on a click outside', async () => {
        const onClose = vi.fn();
        render(
            <>
                <button type="button">Outside</button>
                <Filters filters={[{ key: 'date', label: 'Date', content: <input aria-label="Date"/>, onClose }]}/>
            </>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);
        await userEvent.keyboard('{Escape}');
        expect(onClose).toHaveBeenLastCalledWith('escape');

        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await userEvent.click(screen.getByRole('button', { name: 'Outside' }));
        expect(onClose).toHaveBeenLastCalledWith('outside');
        expect(onClose).toHaveBeenCalledTimes(2);
    });

    it('closes a popup when Tab moves the focus out of it', async () => {
        render(
            <>
                {renderFilters()}
                <button type="button">After</button>
            </>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard('{Tab}');
        await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    });

    it('gives the focus to Add filter after Delete on an added chip', async () => {
        const AddedFilter = () => {
            const [user, setUser] = useState('root');
            return <Filters filters={[{ key: 'user', label: 'User', valueLabel: user, isAddable: true, content: 'x', onClear: () => setUser('') }]}/>;
        };
        render(<AddedFilter/>);
        screen.getByRole('button', { name: 'User: root' }).focus();

        await userEvent.keyboard('{Delete}');
        expect(screen.queryByRole('button', { name: /User/ })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveFocus();
    });

    it('leaves the focus where a click outside put it', async () => {
        render(
            // The area is above the chips, where the popup does not cover it, and cannot take the focus
            <>
                <div data-testid="outside" style={{ height: 40 }}/>
                {renderFilters()}
            </>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.click(screen.getByTestId('outside'));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Date' })).not.toHaveFocus();
    });
});

const PathFilter = ({ initialValue }: { initialValue: string }) => {
    const [value, setValue] = useState(initialValue);
    return (
        <div style={{ width: 260 }}>
            <Filters filters={[{ key: 'path', label: 'Path', valueLabel: value, content: <input aria-label="Path"/>, onClear: () => setValue('') }]}/>
        </div>
    );
};

describe('Filters chip', () => {
    it.each(['{Delete}', '{Backspace}'])('clears a filled chip with %s and keeps the focus on it', async (key) => {
        render(<PathFilter initialValue="/sites"/>);
        screen.getByRole('button', { name: 'Path: /sites' }).focus();

        await userEvent.keyboard(key);
        expect(screen.getByRole('button', { name: 'Path' })).toHaveFocus();
    });

    it('closes the popup on Escape with the focus on the clear button', async () => {
        render(<PathFilter initialValue="/sites"/>);
        await userEvent.click(screen.getByRole('button', { name: 'Path: /sites' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Path' }).contains(document.activeElement)).toBe(true);
        screen.getByRole('button', { name: 'Clear the Path filter' }).focus();

        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('cuts a value wider than its line, and shows it in full in a tooltip', async () => {
        render(<PathFilter initialValue="/sites/digitall/home/a-very-long-path/that-the-chip-cannot-show"/>);
        const chip = screen.getByRole('button', { name: /^Path:/ });
        expect(chip.getBoundingClientRect().width).toBeLessThanOrEqual(260);

        await userEvent.hover(chip);
        expect(await screen.findByRole('tooltip')).toHaveTextContent('Path: /sites/digitall/home/a-very-long-path/that-the-chip-cannot-show');
    });
});

// The gap between a chip and its popup, which stays the same wherever the chip is
const popupGap = (chip: HTMLElement) => screen.getByRole('dialog').getBoundingClientRect().top - chip.getBoundingClientRect().bottom;

const DateFilter = () => {
    const [date, setDate] = useState('');
    return (
        <Filters
            filters={[{
                key: 'date',
                label: 'Date',
                valueLabel: date,
                onClear: () => setDate(''),
                content: (
                    <DateTimeInput
                        aria-label="Date"
                        locale="en"
                        type="date"
                        value={date || null}
                        onChange={(_event, value) => setDate(value?.toString() ?? '')}
                    />
                ),
            }]}
        />
    );
};

describe('Filters popup', () => {
    // The animation of a Drawer keeps a transform, which would move a popup that is not in a portal
    it('stays below its chip in an open Drawer', async () => {
        render(<Drawer isOpen aria-label="Users">{renderFilters()}</Drawer>);
        await Promise.all(document.getAnimations().map(animation => animation.finished));
        const chip = screen.getByRole('button', { name: 'Date' });

        await userEvent.click(chip);
        await waitFor(() => expect(popupGap(chip)).toBe(4));
    });

    it('follows its chip when the container scrolls', async () => {
        render(
            <div data-testid="scroller" style={{ height: 300, overflow: 'auto' }}>
                <div style={{ height: 40 }}/>
                {renderFilters()}
                <div style={{ height: 600 }}/>
            </div>,
        );
        const chip = screen.getByRole('button', { name: 'Date' });

        await userEvent.click(chip);
        await waitFor(() => expect(popupGap(chip)).toBe(4));
        screen.getByTestId('scroller').scrollTop = 30;
        await waitFor(() => expect(popupGap(chip)).toBe(4));
    });

    it('stays open on a click in the calendar of a DateTimeInput', async () => {
        render(<DateFilter/>);
        await userEvent.click(screen.getByRole('button', { name: 'Date' }));
        await expect.poll(() => screen.getByRole('dialog', { name: 'Date' }).contains(document.activeElement)).toBe(true);

        await userEvent.keyboard(' ');
        await userEvent.click(await screen.findByRole('button', { name: 'Go to the next month' }));
        expect(screen.getByRole('dialog', { name: 'Date' })).toBeInTheDocument();
    });
});

describe('Filters in a wide CollectionBar', () => {
    // Case 1 of the issue: the filters on the left, the column button at the right end
    it('puts the end blocks at the right end of the bar', () => {
        render(
            <div style={{ width: 800 }}>
                <CollectionBar aria-label="Filters" end={<button type="button">End</button>}>
                    {renderFilters()}
                </CollectionBar>
            </div>,
        );
        const bar = screen.getByRole('group', { name: 'Filters' });
        const contentRight = bar.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(bar).paddingRight);
        const end = screen.getByRole('button', { name: 'End' }).getBoundingClientRect();
        const chip = screen.getByRole('button', { name: 'Date' }).getBoundingClientRect();
        expect(end.right).toBeCloseTo(contentRight, 0);
        expect(end.top).toBeLessThan(chip.bottom);
    });
});

describe('Filters in a narrow CollectionBar', () => {
    it('wraps: the end blocks go below the filters', () => {
        render(
            <div style={{ width: 320 }}>
                <CollectionBar aria-label="Filters" end={<button style={{ width: 200 }} type="button">End</button>}>
                    {renderFilters()}
                </CollectionBar>
            </div>,
        );
        const bar = screen.getByRole('group', { name: 'Filters' });
        const contentRight = bar.getBoundingClientRect().right - Number.parseFloat(getComputedStyle(bar).paddingRight);
        const chip = screen.getByRole('button', { name: 'Date' }).getBoundingClientRect();
        const end = screen.getByRole('button', { name: 'End' }).getBoundingClientRect();
        expect(end.top).toBeGreaterThanOrEqual(chip.bottom);
        // On its own line, the end group stays at the right end
        expect(end.right).toBeCloseTo(contentRight, 0);
    });
});

describe('Filters pointer', () => {
    // The chip of an added filter with no value leaves when its popup closes, and the controls after it move
    it('opens the Add filter menu on a click while the popup of an added chip with no value is open', async () => {
        render(
            <Filters
                filters={[
                    { key: 'user', label: 'User', isAddable: true, content: <input aria-label="User"/> },
                    { key: 'action', label: 'Action', isAddable: true, content: <input aria-label="Action"/> },
                ]}
            />,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Add filter' }));
        await userEvent.click(screen.getByText('User'));
        await expect.poll(() => screen.getByRole('dialog', { name: 'User' }).contains(document.activeElement)).toBe(true);

        await userEvent.click(screen.getByRole('button', { name: 'Add filter' }));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveAttribute('aria-expanded', 'true');
    });
});

describe('CollectionBar search', () => {
    // The product sets the width of a SearchInput with a class of its own, which reaches the root of the SearchInput
    it('gives a SearchInput the width of a class of the product, in end and in children', () => {
        const style = document.createElement('style');
        style.textContent = '.productSearch { width: 320px; }';
        document.head.append(style);
        const search = <SearchInput aria-label="Search" className="productSearch" value="" onChange={() => undefined}/>;

        const { rerender } = render(<CollectionBar aria-label="Filters" end={search}/>);
        expect(screen.getByRole('search').getBoundingClientRect().width).toBe(320);

        rerender(<CollectionBar aria-label="Filters">{search}</CollectionBar>);
        expect(screen.getByRole('search').getBoundingClientRect().width).toBe(320);
        style.remove();
    });
});

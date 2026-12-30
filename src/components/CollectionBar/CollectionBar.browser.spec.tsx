import { render, screen } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { CollectionBar } from './index';
import { Button, Dropdown, SearchInput } from '~/components';

import type { ReactNode } from 'react';

const search = <div key="search" style={{ width: 200 }}><SearchInput aria-label="Search"/></div>;
const columns = <Button key="columns" label="Columns"/>;

const renderBar = (width: number, start: ReactNode, end: ReactNode = [search, columns]) => render(
    <div style={{ width }}>
        <CollectionBar aria-label="User filters" end={end} start={start}/>
    </div>,
);

const box = (name: string) => screen.getByRole('button', { name }).getBoundingClientRect();
const searchBox = () => screen.getByRole('searchbox', { name: 'Search' }).getBoundingClientRect();
const barBox = () => screen.getByRole('group').getBoundingClientRect();
const middle = ({ top, height }: DOMRect) => top + (height / 2);
// The space between a control and the edge of the bar
const inset = 8;

describe('CollectionBar', () => {
    it('keeps every control on one line, on its side, in the given order', () => {
        renderBar(800, [<Button key="status" label="Status"/>, <Button key="author" label="Author"/>]);
        expect(middle(box('Author'))).toBeCloseTo(middle(box('Status')), 0);
        expect(middle(searchBox())).toBeCloseTo(middle(box('Status')), 0);
        expect(middle(box('Columns'))).toBeCloseTo(middle(box('Status')), 0);
        expect(box('Status').left).toBeCloseTo(barBox().left + inset, 0);
        expect(box('Author').left).toBeGreaterThan(box('Status').right);
        expect(searchBox().left).toBeGreaterThan(box('Author').right);
        expect(box('Columns').left).toBeGreaterThan(searchBox().right);
        expect(box('Columns').right).toBeCloseTo(barBox().right - inset, 0);
    });

    it('puts the right side below, on the right, and gives the left side the full width', () => {
        renderBar(300, [<Button key="status" label="Status"/>, <div data-testid="last" key="author" style={{ flexGrow: 1 }}><Button label="Author"/></div>]);
        expect(middle(box('Author'))).toBeCloseTo(middle(box('Status')), 0);
        expect(screen.getByTestId('last').getBoundingClientRect().right).toBeCloseTo(barBox().right - inset, 0);
        expect(searchBox().top).toBeGreaterThan(box('Status').bottom);
        expect(middle(box('Columns'))).toBeCloseTo(middle(searchBox()), 0);
        expect(box('Columns').right).toBeCloseTo(barBox().right - inset, 0);
    });

    it('wraps a side that is too long for its line, and hides nothing', () => {
        renderBar(180, [<Button key="status" label="Publication status"/>, <Button key="author" label="Last modified by"/>]);
        expect(box('Last modified by').top).toBeGreaterThan(box('Publication status').bottom);
        expect(box('Columns').top).toBeGreaterThan(searchBox().bottom);
        expect(box('Columns').right).toBeCloseTo(barBox().right - inset, 0);
        for (const { left, right } of [box('Publication status'), box('Last modified by'), searchBox(), box('Columns')]) {
            expect(left).toBeGreaterThanOrEqual(barBox().left);
            expect(right).toBeLessThanOrEqual(barBox().right);
        }
    });

    it('keeps a control longer than the bar inside it, on each side', () => {
        renderBar(180, <Button label="A status with a name much longer than the bar"/>, <Dropdown data={[]} label="A column with a name much longer than the bar" value=""/>);
        for (const { left, right } of [box('A status with a name much longer than the bar'), screen.getByRole('listbox').getBoundingClientRect()]) {
            expect(left).toBeGreaterThanOrEqual(barBox().left + inset);
            expect(right).toBeLessThanOrEqual(barBox().right - inset);
        }
    });

    it('gives no room to an empty side, and keeps the other side in place', () => {
        const Nothing = (): null => null;
        // Each side is as wide as the line: any room for the empty one would push it
        const { unmount } = renderBar(400, <Nothing/>, <div style={{ width: 384 }}><Button label="Columns"/></div>);
        expect(box('Columns').left).toBeCloseTo(barBox().left + inset, 0);
        expect(barBox().height).toBeCloseTo(box('Columns').height + (2 * inset), 0);
        unmount();

        renderBar(400, <div style={{ width: 384 }}><Button label="Status"/></div>, null);
        expect(box('Status').left).toBeCloseTo(barBox().left + inset, 0);
        expect(barBox().height).toBeCloseTo(box('Status').height + (2 * inset), 0);
    });
});

describe('CollectionBar keyboard', () => {
    it('reaches the controls in the order they are shown with Tab', async () => {
        render(
            <>
                <button type="button">before</button>
                <CollectionBar aria-label="User filters" end={[search, columns]} start={<Button label="Status"/>}/>
                <button type="button">after</button>
            </>,
        );
        screen.getByRole('button', { name: 'before' }).focus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'Status' })).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'Columns' })).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'after' })).toHaveFocus();
    });
});

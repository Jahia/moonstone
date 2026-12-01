import { render, screen } from '@testing-library/react';

import { CollectionBar } from './index';

describe('CollectionBar', () => {
    it('should display additional attributes, and name itself after them', () => {
        render(<CollectionBar aria-label="Filters" data-custom="test" data-moonstone="Foo"><button type="button">Export</button></CollectionBar>);
        const bar = screen.getByRole('group', { name: 'Filters' });
        expect(bar).toHaveAttribute('data-custom', 'test');
        expect(bar).toHaveAttribute('data-moonstone', 'CollectionBar');
    });

    it('should keep the style of the consumer beside searchInputWidth', () => {
        render(<CollectionBar aria-label="Filters" searchInputWidth="280px" style={{ marginTop: '4px' }}><button type="button">Export</button></CollectionBar>);
        const bar = screen.getByRole('group', { name: 'Filters' });
        expect(bar.style.getPropertyValue('--moon-collectionBar-searchInputWidth')).toBe('280px');
        expect(bar).toHaveStyle({ marginTop: '4px' });
    });

    it('renders the end blocks after the other blocks', () => {
        render(<CollectionBar aria-label="Filters" end={<button type="button">End</button>}><button type="button">Start</button></CollectionBar>);
        const [start, end] = screen.getAllByRole('button');
        expect(start).toHaveTextContent('Start');
        expect(end).toHaveTextContent('End');
    });
});

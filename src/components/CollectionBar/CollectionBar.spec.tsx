import { render, screen } from '@testing-library/react';

import { CollectionBar } from './index';

describe('CollectionBar', () => {
    it('should display additional attributes, and name itself after them', () => {
        render(<CollectionBar aria-label="Filters" data-custom="test" data-moonstone="Foo"><button type="button">Export</button></CollectionBar>);
        const bar = screen.getByRole('group', { name: 'Filters' });
        expect(bar).toHaveAttribute('data-custom', 'test');
        expect(bar).toHaveAttribute('data-moonstone', 'CollectionBar');
    });

    it('should require an aria-label', () => {
        // @ts-expect-error testing with no aria-label
        render(<CollectionBar><button type="button">Export</button></CollectionBar>);
        expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('should render the end blocks after the other blocks', () => {
        render(<CollectionBar aria-label="Filters" end={<button type="button">End</button>}><button type="button">Start</button></CollectionBar>);
        const [start, end] = screen.getAllByRole('button');
        expect(start).toHaveTextContent('Start');
        expect(end).toHaveTextContent('End');
    });
});

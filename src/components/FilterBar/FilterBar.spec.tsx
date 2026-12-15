import { render, screen } from '@testing-library/react';

import { FilterBar } from './index';

describe('FilterBar', () => {
    it('should display additional attributes, and name itself after them', () => {
        render(<FilterBar aria-label="Filters" data-custom="test" data-moonstone="Foo"><button type="button">Export</button></FilterBar>);
        const bar = screen.getByRole('group', { name: 'Filters' });
        expect(bar).toHaveAttribute('data-custom', 'test');
        expect(bar).toHaveAttribute('data-moonstone', 'FilterBar');
    });

    it('should require an aria-label', () => {
        // @ts-expect-error testing with no aria-label
        render(<FilterBar><button type="button">Export</button></FilterBar>);
        expect(screen.getByRole('group')).toBeInTheDocument();
    });

    it('should render the end blocks after the other blocks', () => {
        render(<FilterBar aria-label="Filters" end={<button type="button">End</button>}><button type="button">Start</button></FilterBar>);
        const [start, end] = screen.getAllByRole('button');
        expect(start).toHaveTextContent('Start');
        expect(end).toHaveTextContent('End');
    });
});

import { render, screen } from '@testing-library/react';

import { CollectionBar } from './index';

describe('CollectionBar', () => {
    it('should be a named group that shows the start before the end', () => {
        render(<CollectionBar aria-label="User filters" end="Columns" start="Status"/>);
        expect(screen.getByRole('group', { name: 'User filters' })).toHaveTextContent('StatusColumns');
    });

    it('should display additional class names and attributes', () => {
        render(<CollectionBar className="extra" data-custom="test" data-moonstone="Foo"/>);
        expect(screen.getByRole('group')).toHaveClass('extra');
        expect(screen.getByRole('group')).toHaveAttribute('data-custom', 'test');
        expect(screen.getByRole('group')).toHaveAttribute('data-moonstone', 'CollectionBar');
    });
});

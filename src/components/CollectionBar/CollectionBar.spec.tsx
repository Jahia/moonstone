import { render, screen } from '@testing-library/react';
import { createRef } from 'react';

import { CollectionBar } from './index';

describe('CollectionBar', () => {
    it('should be a group named by its aria-label', () => {
        render(<CollectionBar aria-label="User filters"/>);
        expect(screen.getByRole('group', { name: 'User filters' })).toBeInTheDocument();
    });

    it('should display additional class names and attributes', () => {
        render(<CollectionBar className="extra" data-custom="test" data-moonstone="Foo"/>);
        expect(screen.getByRole('group')).toHaveClass('extra');
        expect(screen.getByRole('group')).toHaveAttribute('data-custom', 'test');
        expect(screen.getByRole('group')).toHaveAttribute('data-moonstone', 'CollectionBar');
    });

    it('should forward the ref to the group', () => {
        const ref = createRef<HTMLDivElement>();
        render(<CollectionBar ref={ref}/>);
        expect(ref.current).toBe(screen.getByRole('group'));
    });
});

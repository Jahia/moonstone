import { render, screen } from '@testing-library/react';

import { EmptyData } from './index';
import { Love } from '~/icons';

describe('EmptyData', () => {
    it('should display additional class names', () => {
        render(
            <EmptyData
                className="extra"
                data-moonstone="Foo"
                data-testid="empty-data"
                message="Empty"
            />,
        );
        expect(screen.getByTestId('empty-data')).toHaveClass('extra');
        expect(screen.getByTestId('empty-data')).toHaveAttribute('data-moonstone', 'EmptyData');
    });

    it('should display title as a level 3 heading', () => {
        render(<EmptyData message="Empty" title="No Data Found"/>);
        expect(screen.getByRole('heading', { level: 3, name: 'No Data Found' })).toBeInTheDocument();
    });

    it('should display message', () => {
        render(<EmptyData message="Please try again later"/>);
        expect(screen.getByText('Please try again later')).toBeInTheDocument();
    });

    it('should display icon', () => {
        render(
            <EmptyData
                icon={<Love data-testid="empty-data-icon"/>}
                message="Empty"
            />,
        );
        expect(screen.getByTestId('empty-data-icon')).toBeInTheDocument();
    });

    it('should display title, message and icon together', () => {
        render(
            <EmptyData
                icon={<Love data-testid="icon"/>}
                message="Check back soon"
                title="No Data"
            />,
        );
        expect(screen.getByText('No Data')).toBeInTheDocument();
        expect(screen.getByText('Check back soon')).toBeInTheDocument();
        expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { EmptyCardSelector } from './index';
import { Love } from '~/icons';

describe('EmptyCardSelector', () => {
    it('should display additional class names', () => {
        render(
            <EmptyCardSelector
                className="extra"
                data-moonstone="Foo"
                data-testid="empty-card-selector"
            />,
        );
        expect(screen.getByTestId('empty-card-selector')).toHaveClass('extra');
        expect(screen.getByTestId('empty-card-selector')).toHaveAttribute('data-moonstone', 'EmptyCardSelector');
    });

    it('should display label', () => {
        render(<EmptyCardSelector label="this label"/>);
        expect(screen.getByText('this label')).toBeInTheDocument();
    });

    it('should display iconStart', () => {
        render(
            <EmptyCardSelector
                iconStart={<Love data-testid="emptyCardSelector-startIcon"/>}
            />,
        );
        expect(
            screen.getByTestId('emptyCardSelector-startIcon'),
        ).toBeInTheDocument();
    });

    it('should call onClick when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <EmptyCardSelector data-testid="card-selector" onClick={onClick}/>,
        );
        await user.click(screen.getByTestId('card-selector'));

        expect(onClick).toHaveBeenCalled();
    });

    it('should not throw when clicked without onClick', async () => {
        const user = userEvent.setup();
        const onError = vi.fn();
        window.addEventListener('error', onError);

        render(<EmptyCardSelector data-testid="card-selector"/>);
        await user.click(screen.getByTestId('card-selector'));

        window.removeEventListener('error', onError);
        expect(onError).not.toHaveBeenCalled();
    });

    it('should be disabled', () => {
        render(<EmptyCardSelector isDisabled data-testid="card-selector"/>);
        expect(screen.getByTestId('card-selector')).toHaveClass(
            'moonstone-emptyCardSelector_disabled',
        );
    });

    it('should be disabled when isReadOnly', () => {
        render(<EmptyCardSelector isReadOnly data-testid="card-selector"/>);
        expect(screen.getByTestId('card-selector')).toHaveClass(
            'moonstone-emptyCardSelector_disabled',
        );
    });

    it('should not call onClick when disabled', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <EmptyCardSelector
                isDisabled
                data-testid="card-selector"
                onClick={onClick}
            />,
        );
        await user.click(screen.getByTestId('card-selector'));

        expect(onClick).not.toHaveBeenCalled();
    });
});

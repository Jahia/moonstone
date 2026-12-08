import { render, screen } from '@testing-library/react';

import { Banner } from '~/components';

describe('Banner', () => {
    it('should display additional className', () => {
        render(<Banner className="extra" data-moonstone="Foo" data-testid="banner" title="Test banner">Banner content</Banner>);
        expect(screen.getByTestId('banner')).toHaveClass('extra');
        expect(screen.getByTestId('banner')).toHaveAttribute('data-moonstone', 'Banner');
    });

    it('should display children', () => {
        render(<Banner data-testid="banner" title="Test banner">Banner content</Banner>);
        expect(screen.getByText('Banner content')).toBeInTheDocument();
    });

    it('should display title', () => {
        render(<Banner data-testid="banner" title="Test banner">Banner content</Banner>);
        expect(screen.getByText('Test banner')).toBeInTheDocument();
    });

    const bannerVariants = ['neutral', 'info', 'warning', 'danger'] as const;
    test.each(bannerVariants)(
        'should use the specified variant %s',
        (variant) => {
            render(
                <Banner
                    data-testid="moonstone-banner"
                    title="Test banner"
                    variant={variant}
                >
                    Banner content
                </Banner>,
            );
            expect(screen.getByTestId('moonstone-banner')).toHaveClass(
                `moonstone-banner_${variant}`,
            );
        },
    );

    test.each([['neutral', 'status'], ['info', 'status'], ['warning', 'alert'], ['danger', 'alert']] as const)(
        'should announce a %s banner with the %s role',
        (variant, role) => {
            render(<Banner title="Test banner" variant={variant}>Banner content</Banner>);
            expect(screen.getByRole(role)).toHaveTextContent('Banner content');
        },
    );

    it('should let the consumer override the role', () => {
        render(<Banner role="region" title="Test banner" variant="danger">Banner content</Banner>);
        expect(screen.getByRole('region')).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
});

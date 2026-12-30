import { render, screen } from '@testing-library/react';

import { TabItem } from './index';
import { tabItemSizes } from './TabItem.types';
import { Love } from '~/icons';

describe('TabItem', () => {
    it('should render', () => {
        render(<TabItem/>);
        expect(screen.getByRole('tab')).toHaveClass('moonstone-tabItem');
    });

    it('should have the specified label', () => {
        render(<TabItem label="TabItem Toto"/>);
        expect(screen.getByText('TabItem Toto')).toBeInTheDocument();
    });

    it('should use label variant heading & weight semiBold on size big', () => {
        render(<TabItem label="TabItem Toto" size="big"/>);
        expect(screen.getByText('TabItem Toto')).toHaveClass('moonstone-variant_heading');
        expect(screen.getByText('TabItem Toto')).toHaveClass('moonstone-weight_semiBold');
    });

    it('should display the icon', () => {
        render(<TabItem icon={<Love data-testid="svg"/>}/>);
        expect(screen.getByTestId('svg')).toBeInTheDocument();
    });

    it('should display the icon at default size on size big', () => {
        render(<TabItem icon={<Love data-testid="svg"/>} size="big"/>);
        expect(screen.queryByTestId('svg')).toHaveClass('moonstone-icon_default');
    });

    it('should have the specified label and an icon', () => {
        render(<TabItem icon={<Love data-testid="svg"/>} label="TabItem Toto"/>);
        expect(screen.getByText('TabItem Toto')).toBeInTheDocument();
        expect(screen.getByTestId('svg')).toBeInTheDocument();
    });

    it('should use the reverse mode', () => {
        render(<TabItem isReversed data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveClass('moonstone-reverse');
    });

    it('should be disabled', () => {
        render(<TabItem isDisabled data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveAttribute('disabled');
    });

    it('should be selected', () => {
        render(<TabItem isSelected data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveClass('moonstone-tabItem_selected');
    });

    it('should not be selected', () => {
        render(<TabItem isSelected={false} data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).not.toHaveClass('moonstone-tabItem_selected');
    });

    it('should use the default size', () => {
        render(<TabItem data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveClass('moonstone-tabItem_default');
    });

    test.each(tabItemSizes)('should use the specified size', (size) => {
        render(<TabItem data-testid="tab-item" size={size}/>);
        expect(screen.getByTestId('tab-item')).toHaveClass(`moonstone-tabItem_${size}`);
    });

    it('should have extra attribute', () => {
        render(<TabItem data-custom="extra" data-moonstone="Foo" data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveAttribute('data-custom', 'extra');
        expect(screen.getByTestId('tab-item')).toHaveAttribute('data-moonstone', 'TabItem');
    });

    it('should have extra className', () => {
        render(<TabItem className="extra" data-testid="tab-item"/>);
        expect(screen.getByTestId('tab-item')).toHaveClass('extra');
    });
});

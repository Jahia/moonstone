import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { CheckboxItem } from './index';

const initProps = {
    id: 'test',
    label: 'Checkbox\'s label',
    value: 'test',
};

describe('CheckboxItem', () => {
    it('should set rootAttributes on its root', () => {
        const { container } = render(<CheckboxItem {...initProps} rootAttributes={{ 'data-sel-role': 'pick' }}/>);
        const roots = container.querySelectorAll('[data-sel-role="pick"]');
        expect(roots).toHaveLength(1);
        expect(roots[0]).toHaveAttribute('data-moonstone', 'CheckboxItem');
    });

    it('should display additional class names', () => {
        const className = 'test';
        const { container } = render(
            <CheckboxItem {...initProps} className={className}/>,
        );
        expect(container.querySelector('.test')).toBeInTheDocument();
        expect(container.querySelector('.test')).toHaveAttribute('data-moonstone', 'CheckboxItem');
    });

    it('should be disabled when isDisabled is set', () => {
        render(
            <CheckboxItem
                {...initProps}
                isDisabled
                data-testid="moonstone-checkboxItem"
            />,
        );
        expect(screen.getByTestId('moonstone-checkboxItem')).toBeDisabled();
    });

    it('should be read-only when isReadOnly is set', () => {
        render(
            <CheckboxItem
                {...initProps}
                isReadOnly
                data-testid="moonstone-checkboxItem"
            />,
        );
        expect(screen.getByTestId('moonstone-checkboxItem')).toHaveAttribute(
            'aria-readonly',
            'true',
        );
    });

    it('should display the description', () => {
        render(<CheckboxItem {...initProps} description="test description"/>);
        expect(screen.getByText('test description')).toBeInTheDocument();
    });

    it('should call onChange function', async () => {
        const user = userEvent.setup();
        const handleOnChange = vi.fn();

        render(
            <CheckboxItem
                {...initProps}
                data-testid="moonstone-checkboxItem"
                onChange={() => handleOnChange()}
            />,
        );
        await user.click(screen.getByTestId('moonstone-checkboxItem'));

        expect(handleOnChange).toHaveBeenCalled();
    });
});

describe('UncontrolledCheckboxItem', () => {
    it('should initially be checked on when the defaultChecked prop is set', () => {
        render(<CheckboxItem {...initProps} defaultChecked/>);
        expect(screen.getByRole('checkbox')).toBeChecked();
    });
});

describe('ControlledCheckboxItem', () => {
    it('should initially be checked on when the checked prop is set', () => {
        render(<CheckboxItem {...initProps} checked/>);
        expect(screen.getByRole('checkbox')).toBeChecked();
    });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';

import { Checkbox } from './index';

describe('Checkbox', () => {
    it('should set rootAttributes on its root', () => {
        const { container } = render(<Checkbox rootAttributes={{ 'data-sel-role': 'pick' }}/>);
        const roots = container.querySelectorAll('[data-sel-role="pick"]');
        expect(roots).toHaveLength(1);
        expect(roots[0]).toHaveAttribute('data-moonstone', 'Checkbox');
    });

    it('should display additional class names', () => {
        const className = 'test';
        const { container } = render(
            <Checkbox aria-label="checkbox" className={className}/>,
        );
        expect(container.getElementsByClassName(className)).toBeTruthy();
    });

    it('should add additional attributes', () => {
        const customAttribute = 'test';
        render(
            <Checkbox aria-label="checkbox" data-custom={customAttribute}/>,
        );
        expect(screen.getByRole('checkbox')).toHaveAttribute(
            'data-custom',
            customAttribute,
        );
        expect(screen.getByRole('checkbox').parentElement).toHaveAttribute('data-moonstone', 'Checkbox');
    });

    it('should call onChange function with checked status', async () => {
        const user = userEvent.setup();
        const handleOnChange = vi.fn((_, value, checked) => [value, checked]);

        render(
            <Checkbox
                data-testid="moonstone-checkbox"
                value="my-value"
                onChange={handleOnChange}
            />,
        );
        await user.click(screen.getByTestId('moonstone-checkbox'));

        expect(handleOnChange).toHaveBeenCalled();
        expect(handleOnChange).toHaveReturnedWith(['my-value', true]); // Checkbox has been checked
    });

    it('should call onChange function with checked status for controlled', async () => {
        const user = userEvent.setup();
        const handleOnChange = vi.fn((_, value, checked) => [value, checked]);

        render(
            <Checkbox
                checked
                data-testid="moonstone-checkbox"
                onChange={handleOnChange}
            />,
        );
        await user.click(screen.getByTestId('moonstone-checkbox'));

        expect(handleOnChange).toHaveBeenCalled();
        expect(handleOnChange).toHaveReturnedWith([undefined, false]); // Checkbox has been unchecked, no value specified
    });

    it('should check off when clicked on', async () => {
        const user = userEvent.setup();

        render(<Checkbox aria-label="checkbox"/>);
        const checkbox = screen.getByRole('checkbox');
        await user.click(checkbox);

        expect(checkbox).toBeChecked();
    });

    it('should un-check when clicked on twice', async () => {
        const user = userEvent.setup();

        render(<Checkbox aria-label="checkbox"/>);
        const checkbox = screen.getByRole('checkbox');
        await user.click(checkbox);
        await user.click(checkbox);

        expect(checkbox).not.toBeChecked();
    });

    it('should be unchecked by default', () => {
        render(<Checkbox aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).not.toBeChecked();
    });

    it('should initially be checked on when the defaultChecked prop is set', () => {
        render(<Checkbox defaultChecked aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('should initially be checked on when the checked prop is set', () => {
        render(<Checkbox checked aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('should initially be mixed state on when the indeterminate prop is set', () => {
        render(<Checkbox indeterminate aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    });

    it('should have mixed state when specified with the isIndeterminate prop', () => {
        render(
            <Checkbox
                indeterminate
                aria-label="checkbox"
                onChange={() => null}
            />,
        );
        expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    });

    it('should set the indeterminate property of the input', () => {
        render(<Checkbox indeterminate aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toHaveProperty('indeterminate', true);
    });

    it('should stay indeterminate when the parent keeps it indeterminate', async () => {
        render(<Checkbox indeterminate aria-label="checkbox" checked={false} onChange={vi.fn()}/>);
        await userEvent.setup().click(screen.getByRole('checkbox'));
        expect(screen.getByRole('checkbox')).toHaveProperty('indeterminate', true);
    });

    it('should have the default size by default', () => {
        render(<Checkbox aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toHaveClass(
            'moonstone-checkbox_sizeDefault',
        );
    });

    it('should use the set size', () => {
        render(
            <Checkbox
                aria-label="checkbox"
                data-testid="moonstone-checkboxDefault"
                size="default"
            />,
        );
        expect(screen.getByTestId('moonstone-checkboxDefault')).toHaveClass(
            'moonstone-checkbox_sizeDefault',
        );

        render(
            <Checkbox
                aria-label="checkbox"
                data-testid="moonstone-checkboxBig"
                size="big"
            />,
        );
        expect(screen.getByTestId('moonstone-checkboxBig')).toHaveClass(
            'moonstone-checkbox_sizeBig',
        );
    });

    it('should be disabled when isDisabled is set', () => {
        render(<Checkbox isDisabled aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toBeDisabled();
    });

    it('should be read-only when isReadOnly is set', () => {
        render(<Checkbox isReadOnly aria-label="checkbox"/>);
        expect(screen.getByRole('checkbox')).toHaveAttribute(
            'aria-readonly',
            'true',
        );
    });

    it('should forward the ref to the input when uncontrolled', () => {
        const ref = createRef<HTMLInputElement>();

        render(<Checkbox aria-label="checkbox" ref={ref}/>);

        expect(ref.current).toBe(screen.getByRole('checkbox'));
    });

    it('should forward the ref to the input when controlled', () => {
        const ref = createRef<HTMLInputElement>();

        render(<Checkbox aria-label="checkbox" checked={false} ref={ref} onChange={vi.fn()}/>);

        expect(ref.current).toBe(screen.getByRole('checkbox'));
    });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { NumberInput } from './index';

describe('NumberInput', () => {
    it('should set rootAttributes on its root', () => {
        const { container } = render(<NumberInput rootAttributes={{ 'data-sel-role': 'pick' }}/>);
        const roots = container.querySelectorAll('[data-sel-role="pick"]');
        expect(roots).toHaveLength(1);
        expect(roots[0]).toHaveAttribute('data-moonstone', 'NumberInput');
    });

    it('should render', () => {
        const { container } = render(<NumberInput data-moonstone="Foo" data-testid="moonstone-numberInput"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toBeInTheDocument();
        expect(container.firstChild).toHaveAttribute('data-moonstone', 'NumberInput');
    });

    it('should have value', () => {
        render(<NumberInput data-testid="moonstone-numberInput" value="15"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('15');
    });

    it('should have default value', () => {
        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="15"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('15');
    });

    it('should have filtered value', () => {
        render(<NumberInput data-testid="moonstone-numberInput" value="test15"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('15');
    });

    it('should have filtered default value', () => {
        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="test15"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('15');
    });

    it('should have attribute inputMode = decimal if allowDecimal', () => {
        render(<NumberInput allowDecimal data-testid="moonstone-numberInput"/>);
        expect(screen.getByTestId('moonstone-numberInput')).toHaveAttribute('inputMode', 'decimal');
    });

    it('should call specified onChange function', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <NumberInput
                data-testid="moonstone-numberInput"
                onChange={handleChange}
            />,
        );
        await user.type(screen.getByTestId('moonstone-numberInput'), '1');

        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should filter user input', async () => {
        const user = userEvent.setup();

        render(
            <NumberInput
                data-testid="moonstone-numberInput"
            />,
        );
        await user.type(screen.getByTestId('moonstone-numberInput'), 'test1234');

        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('1234');
    });

    it('should allow negative value', async () => {
        const user = userEvent.setup();

        render(<NumberInput allowNegative data-testid="moonstone-numberInput"/>);
        await user.type(screen.getByTestId('moonstone-numberInput'), '-1');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('-1');
    });

    it('should not allow negative value', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput"/>);
        await user.type(screen.getByTestId('moonstone-numberInput'), '-1');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('1');
    });

    it('should console warn if min or max is negative but allowNegative is false', () => {
        const warning = vi.spyOn(console, 'warn');
        render(<NumberInput min={-3}/>);
        expect(warning).toHaveBeenCalled();
    });

    it('should console warn if min > max', () => {
        const warning = vi.spyOn(console, 'warn');
        render(<NumberInput max={2} min={5}/>);
        expect(warning).toHaveBeenCalled();
    });

    it('should increase value by step on arrowUp', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="5" step={1}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowUp]');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('6');
    });

    it('should call a consumer onKeyUp and still increase the value on arrowUp', async () => {
        const user = userEvent.setup();
        const onKeyUp = vi.fn();

        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="5" step={1} onKeyUp={onKeyUp}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowUp]');
        expect(onKeyUp).toHaveBeenCalled();
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('6');
    });

    it('should not increase the value when a consumer onKeyUp prevents the default', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput" step={1} value="5" onKeyUp={e => e.preventDefault()}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowUp]');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('5');
    });

    it('should decrease value by step on arrowDown', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="5" step={1}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowDown]');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('4');
    });

    it('should cap value to max on arrowUp', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="5" max={10} step={999}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowUp]');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('10');
    });

    it('should cap value to min on arrowDown', async () => {
        const user = userEvent.setup();

        render(<NumberInput data-testid="moonstone-numberInput" defaultValue="5" min={2} step={999}/>);
        await user.keyboard('[Tab]');
        await user.keyboard('[ArrowDown]');
        expect(screen.getByTestId('moonstone-numberInput')).toHaveValue('2');
    });
},
);

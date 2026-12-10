import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';

import { ButtonToggle, ControlledButtonToggle, UncontrolledButtonToggle } from './index';
import { Apps } from '~/icons';

describe('ButtonToggle', () => {
    it('should render', () => {
        render(
            <ButtonToggle
                data-moonstone="Foo"
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
        expect(
            screen.getByTestId('moonstone-buttonToggle'),
        ).toBeInTheDocument();
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveAttribute('data-moonstone', 'ButtonToggle');
    });

    it('should name the controlled and uncontrolled variants', () => {
        render(
            <>
                <ControlledButtonToggle isPressed={false} data-testid="controlled" label="test me"/>
                <UncontrolledButtonToggle data-testid="uncontrolled" label="test me"/>
            </>,
        );
        expect(screen.getByTestId('controlled')).toHaveAttribute('data-moonstone', 'ControlledButtonToggle');
        expect(screen.getByTestId('uncontrolled')).toHaveAttribute('data-moonstone', 'UncontrolledButtonToggle');
    });

    it('should name a pressed ButtonToggle', () => {
        render(<ButtonToggle isPressed data-moonstone="Foo" data-testid="moonstone-buttonToggle" label="test me"/>);
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveAttribute('data-moonstone', 'ButtonToggle');
    });

    it('should display additional className', () => {
        render(
            <ButtonToggle
                className="test-className"
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveClass(
            'test-className',
        );
    });

    it('should have the specified label', () => {
        render(<ButtonToggle label="test me"/>);
        expect(screen.getByText('test me')).toBeInTheDocument();
    });

    it('should display the iconStart', () => {
        render(
            <ButtonToggle
                iconStart={<Apps data-testid="moonstone-buttonToggleIcon"/>}
            />,
        );
        expect(
            screen.getByTestId('moonstone-buttonToggleIcon'),
        ).toBeInTheDocument();
    });

    it('should display the iconEnd', () => {
        render(
            <ButtonToggle
                iconEnd={<Apps data-testid="moonstone-buttonToggleIconEnd"/>}
                label="test me"
            />,
        );
        expect(
            screen.getByTestId('moonstone-buttonToggleIconEnd'),
        ).toBeInTheDocument();
    });

    it('should not display the iconEnd when no label is provided', () => {
        render(
            <ButtonToggle
                iconEnd={<Apps data-testid="moonstone-buttonToggleIconEnd"/>}
            />,
        );
        expect(
            screen.queryByTestId('moonstone-buttonToggleIconEnd'),
        ).not.toBeInTheDocument();
    });

    it('should have the specified label when an iconStart is provided', () => {
        render(
            <ButtonToggle
                iconStart={<Apps data-testid="moonstone-buttonToggleIcon"/>}
                label="test me"
            />,
        );
        expect(
            screen.getByTestId('moonstone-buttonToggleIcon'),
        ).toBeInTheDocument();
        expect(screen.getByText('test me')).toBeInTheDocument();
    });

    it('should use default size', () => {
        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveClass(
            'moonstone-button',
        );
    });

    it('should use size big', () => {
        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
                size="big"
            />,
        );
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveClass(
            'moonstone-button_big',
        );
    });

    it('should use the reverse mode', () => {
        render(
            <ButtonToggle
                isReversed
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
    });

    it('should be disabled', () => {
        render(
            <ButtonToggle
                isDisabled
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
        expect(screen.getByTestId('moonstone-buttonToggle')).toBeDisabled();
    });

    it('should display a loader when no icon is provided', () => {
        render(
            <ButtonToggle
                isLoading
                data-testid="moonstone-buttonToggle"
                label="test me"
            />,
        );
        expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument();
    });

    it('should display loader when an iconStart is provided', () => {
        render(<ButtonToggle isLoading iconStart={<Apps/>} label="test me"/>);
        expect(screen.getByRole('status', { hidden: true })).toBeInTheDocument();
    });

    it('should prevent click when the button is loading', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <ButtonToggle
                isLoading
                data-testid="moonstone-buttonToggle"
                label="test me"
                onClick={onClick}
            />,
        );
        await user.click(screen.getByTestId('moonstone-buttonToggle'));

        expect(onClick).not.toHaveBeenCalled();
    });

    it('should not display iconStart when the button is loading', () => {
        render(
            <ButtonToggle
                isLoading
                iconStart={<Apps data-testid="moonstone-buttonToggleIcon"/>}
                label="test me"
            />,
        );
        expect(
            screen.queryByTestId('moonstone-buttonToggleIcon'),
        ).not.toBeInTheDocument();
    });

    it('should call onClick function', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
                onClick={onClick}
            />,
        );
        await user.click(screen.getByTestId('moonstone-buttonToggle'));

        expect(onClick).toHaveBeenCalled();
    });

    it('should display as pressed when clicked', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
                onClick={onClick}
            />,
        );
        await user.click(screen.getByTestId('moonstone-buttonToggle'));

        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveClass(
            'moonstone-buttonToggle_pressed',
        );
    });

    it('should display as default when clicked twice', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
                onClick={onClick}
            />,
        );
        await user.click(screen.getByTestId('moonstone-buttonToggle'));
        await user.click(screen.getByTestId('moonstone-buttonToggle'));

        expect(screen.getByTestId('moonstone-buttonToggle')).not.toHaveClass(
            'moonstone-buttonToggle_pressed',
        );
    });

    it('should call onChange function', async () => {
        const user = userEvent.setup();
        const handleOnChange = vi.fn();

        render(
            <ButtonToggle
                data-testid="moonstone-buttonToggle"
                label="test me"
                onChange={handleOnChange}
            />,
        );
        await user.click(screen.getByTestId('moonstone-buttonToggle'));

        expect(handleOnChange).toHaveBeenCalled();
    });

    it('should be pressed if isPressed is set', () => {
        render(<ButtonToggle isPressed data-testid="moonstone-buttonToggle"/>);
        expect(screen.getByTestId('moonstone-buttonToggle')).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    });

    it('should forward the ref to the button when uncontrolled', () => {
        const ref = createRef<HTMLButtonElement>();

        render(<ButtonToggle label="test me" ref={ref}/>);

        expect(ref.current).toBe(screen.getByRole('button'));
    });

    it('should forward the ref to the button when controlled', () => {
        const ref = createRef<HTMLButtonElement>();

        render(<ButtonToggle isPressed={false} label="test me" ref={ref}/>);

        expect(ref.current).toBe(screen.getByRole('button'));
    });

    it('should not throw when clicked without onClick or onChange', async () => {
        const user = userEvent.setup();
        const onError = vi.fn();
        window.addEventListener('error', onError);

        render(<ButtonToggle isPressed={false} label="test me"/>);
        await user.click(screen.getByRole('button'));

        window.removeEventListener('error', onError);
        expect(onError).not.toHaveBeenCalled();
    });
});

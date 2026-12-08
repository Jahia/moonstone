import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FieldBoolean } from './index';
import { Button } from '~/components/Button';
import { Chip } from '~/components/Chip';
import { Add, Love } from '~/icons';

const requiredProps = {
    id: 'test',
    label: 'FieldBoolean label',
};

describe('FieldBoolean', () => {
    it('should display additional class names', () => {
        render(<FieldBoolean data-moonstone="Foo" {...requiredProps} className="extra" data-testid="fieldBoolean"/>);
        expect(screen.getByTestId('fieldBoolean')).toHaveClass('extra');
        expect(screen.getByTestId('fieldBoolean')).toHaveAttribute('data-moonstone', 'FieldBoolean');
    });

    it('should display label', () => {
        render(<FieldBoolean {...requiredProps}/>);
        expect(screen.getByText('FieldBoolean label')).toBeInTheDocument();
    });

    it('should display chips', () => {
        render(<FieldBoolean {...requiredProps} chips={<Chip label="FieldBoolean chip"/>}/>);
        expect(screen.getByText('FieldBoolean chip')).toBeInTheDocument();
    });

    it('should display helper', () => {
        render(<FieldBoolean {...requiredProps} helper="FieldBoolean helper"/>);
        expect(screen.getByText('FieldBoolean helper')).toBeInTheDocument();
    });

    it('should display formatted helper', () => {
        render(<FieldBoolean {...requiredProps} helper={<strong>FieldBoolean helper</strong>}/>);
        expect(screen.getByText('FieldBoolean helper').tagName).toBe('STRONG');
    });

    it('should display checkbox', () => {
        render(
            <FieldBoolean
                {...requiredProps}
                checkboxAttributes={{ value: 'checkbox' }}
                className="extra"
            />,
        );
        expect(screen.getByRole('checkbox')).toBeInTheDocument();
    });

    it('should be checked when clicked', async () => {
        render(
            <FieldBoolean
                {...requiredProps}
                checkboxAttributes={{ value: 'checkbox' }}
                className="extra"
            />,
        );
        await userEvent.click(screen.getByRole('checkbox'));
        expect(screen.getByRole('checkbox')).toBeChecked();
    });

    it('should display buttons', () => {
        render(<FieldBoolean {...requiredProps} buttons={<Button label="Click me"/>}/>);
        expect(screen.getByText('Click me')).toBeInTheDocument();
    });

    it('should display multiple buttons', () => {
        render(
            <FieldBoolean
                {...requiredProps}
                buttons={(
                    <>
                        <Button icon={<Add/>} label="Click me"/>
                        <Button icon={<Love/>} label="Click me"/>
                    </>
                )}
            />,
        );
        expect(screen.getAllByText('Click me')).toHaveLength(2);
    });

    it('should call onClick when button is clicked', async () => {
        const onClick = vi.fn();
        render(
            <FieldBoolean
                {...requiredProps}
                buttons={<Button data-testid="testButton" label="Click me" onClick={onClick}/>}
            />,
        );
        await userEvent.click(
            screen.getByTestId('testButton'),
        );
        expect(onClick).toHaveBeenCalled();
    });

    it('should display as error variant', () => {
        render(<FieldBoolean {...requiredProps} hasError data-testid="fieldBoolean"/>);
        expect(screen.getByTestId('fieldBoolean')).toHaveClass(
            'moonstone-field_error',
        );
    });

    it('should display errorMessage', () => {
        render(
            <FieldBoolean {...requiredProps} hasError errorMessage="FieldBoolean errorMessage"/>,
        );
        expect(
            screen.getByText('FieldBoolean errorMessage'),
        ).toBeInTheDocument();
    });

    it('should name the checkbox with its label, and describe it with its helper and its error', () => {
        render(
            <FieldBoolean
                {...requiredProps}
                hasError
                errorMessage="Required"
                helper="Help"
                label="Accept"
            />,
        );
        const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
        expect(checkbox).toHaveAccessibleDescription('Help Required');
        expect(checkbox).toBeInvalid();
        expect(screen.getByRole('alert')).toHaveTextContent('Required');
    });
});

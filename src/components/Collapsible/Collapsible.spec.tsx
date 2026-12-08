import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Collapsible } from './index';

describe('Collapsible', () => {
    it('should display additional className', () => {
        render(
            <Collapsible
                className="extra"
                data-moonstone="Foo"
                data-testid="moonstone-collapsible"
                label="test"
            >
                content here
            </Collapsible>,
        );
        expect(screen.getByTestId('moonstone-collapsible')).toHaveClass(
            'extra',
        );
        expect(screen.getByTestId('moonstone-collapsible')).toHaveAttribute('data-moonstone', 'Collapsible');
    });
});

describe('UncontrolledCollapsible', () => {
    it('should be collapsed by default', () => {
        render(<Collapsible label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: false }),
        ).toBeInTheDocument();
    });
    it('should be expanded when isDefaultExpanded is set to true', () => {
        render(<Collapsible isDefaultExpanded label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: true }),
        ).toBeInTheDocument();
    });

    it('should be collpased when I click on it when it is expanded', async () => {
        const user = userEvent.setup();

        render(<Collapsible isDefaultExpanded label="test">content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        expect(
            screen.getByRole('button', { expanded: false }),
        ).toBeInTheDocument();
    });

    it('should be collapsed when isDefaultExpanded is set to false', () => {
        render(<Collapsible isDefaultExpanded={false} label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: false }),
        ).toBeInTheDocument();
    });

    it('should be expanded when I click on it when it is collapsed', async () => {
        const user = userEvent.setup();

        render(<Collapsible isDefaultExpanded={false} label="test">content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        expect(
            screen.getByRole('button', { expanded: true }),
        ).toBeInTheDocument();
    });

    it('should call the onClick function', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(<Collapsible label="test" onClick={onClick}>content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalled();
    });

    it('should not throw when clicked without onClick', async () => {
        const user = userEvent.setup();
        const onError = vi.fn();
        window.addEventListener('error', onError);

        render(<Collapsible label="test">content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        window.removeEventListener('error', onError);
        expect(onError).not.toHaveBeenCalled();
    });
});

describe('ControlledCollapsible', () => {
    it('should be collapsed by default', () => {
        render(<Collapsible label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: false }),
        ).toBeInTheDocument();
    });

    it('should be expanded when isExpanded is set to true', () => {
        render(<Collapsible isExpanded label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: true }),
        ).toBeInTheDocument();
    });

    it('should be collapsed when isExpanded is set to false', () => {
        render(<Collapsible isExpanded={false} label="test">content here</Collapsible>);
        expect(
            screen.getByRole('button', { expanded: false }),
        ).toBeInTheDocument();
    });

    it('should call the onClick function', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(<Collapsible isExpanded label="test" onClick={onClick}>content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalled();
    });

    it('should not throw when clicked without onClick', async () => {
        const user = userEvent.setup();
        const onError = vi.fn();
        window.addEventListener('error', onError);

        render(<Collapsible isExpanded label="test">content here</Collapsible>);
        await user.click(screen.getByRole('button'));

        window.removeEventListener('error', onError);
        expect(onError).not.toHaveBeenCalled();
    });
});

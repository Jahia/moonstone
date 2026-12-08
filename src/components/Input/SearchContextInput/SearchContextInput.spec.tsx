import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { SearchContextInput } from './index';
import { Dropdown } from '~/components';
import { Field } from '~/components/Field';
import { dropdownData } from '~/data/dropdownData';

const requiredProps = {
    searchContext: (
        <Dropdown
            data={dropdownData}
            data-testid="test-searchContext"
            value=""
        />
    ),
};

describe('SearchContextInput', () => {
    it('should set rootAttributes on its root', () => {
        const { container } = render(<SearchContextInput {...requiredProps} rootAttributes={{ 'data-sel-role': 'pick' }}/>);
        const roots = container.querySelectorAll('[data-sel-role="pick"]');
        expect(roots).toHaveLength(1);
        expect(roots[0]).toHaveAttribute('data-moonstone', 'SearchContextInput');
    });

    it('should render', () => {
        render(<SearchContextInput {...requiredProps} data-testid="moonstone-input"/>);
        expect(screen.getByTestId('moonstone-input')).toBeInTheDocument();
    });

    it('should have the role search', () => {
        render(<SearchContextInput data-moonstone="Foo" {...requiredProps}/>);
        expect(screen.getByRole('search')).toBeInTheDocument();
        expect(screen.getByRole('search')).toHaveAttribute('data-moonstone', 'SearchContextInput');
    });

    it('should always have big size', async () => {
        const user = userEvent.setup();

        render(<SearchContextInput {...requiredProps} data-testid="moonstone-input"/>);
        await user.type(screen.getByTestId('moonstone-input'), 'type a value');

        expect(screen.getByDisplayValue('type a value')).toBeInTheDocument();
    });

    it('should display search context', () => {
        render(
            <SearchContextInput {...requiredProps}/>,
        );
        expect(screen.getByTestId('test-searchContext')).toBeInTheDocument();
    });

    it('should not link the search context to a Field around it', () => {
        render(
            <Field helper="Help" id="search" label="Search">
                <SearchContextInput {...requiredProps}/>
            </Field>,
        );
        const dropdown = screen.getByRole('listbox');
        expect(dropdown).not.toHaveAttribute('aria-labelledby');
        expect(dropdown).not.toHaveAttribute('aria-describedby');
    });
});

describe('UncontrolledSearchContextInput', () => {
    it('should reset field when we click on the reset button of the search input', async () => {
        const user = userEvent.setup();

        render(
            <SearchContextInput
                {...requiredProps}
                data-testid="moonstone-input"
                defaultValue="test-default-value"
            />,
        );
        await user.click(screen.getByLabelText('Reset'));

        expect(screen.getByTestId('moonstone-input')).toHaveValue('');
    });

    it('should call specified onChange function', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <SearchContextInput
                {...requiredProps}
                data-testid="moonstone-input"
                defaultValue="test-default-value"
                onChange={handleChange}
            />,
        );
        await user.type(screen.getByTestId('moonstone-input'), '1');

        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should call specified onClear function', async () => {
        const user = userEvent.setup();
        const handleClear = vi.fn();

        render(
            <SearchContextInput
                {...requiredProps}
                defaultValue="test-default-value"
                onClear={handleClear}
            />,
        );
        await user.click(screen.getByLabelText('Reset'));

        expect(handleClear).toHaveBeenCalledTimes(1);
    });
});

describe('ControlledSearchContextInput', () => {
    it('should call specified onChange function', async () => {
        const user = userEvent.setup();
        const handleChange = vi.fn();

        render(
            <SearchContextInput
                {...requiredProps}
                data-testid="moonstone-input"
                value="test-value"
                onChange={handleChange}
            />,
        );
        await user.type(screen.getByTestId('moonstone-input'), '1');

        expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('should call specified onClear function', async () => {
        const user = userEvent.setup();
        const handleClear = vi.fn();

        render(
            <SearchContextInput
                {...requiredProps}
                value="test-value"
                onChange={() => null}
                onClear={handleClear}
            />,
        );
        await user.click(screen.getByLabelText('Reset'));

        expect(handleClear).toHaveBeenCalledTimes(1);
    });
});

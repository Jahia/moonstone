import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { RadioGroup } from '../RadioGroup';
import { RadioItem } from './index';

describe('radio', () => {
    it('should set rootAttributes on its root', () => {
        const { container } = render(<RadioGroup name="test-name"><RadioItem id="radio-01" label="radio 01" rootAttributes={{ 'data-sel-role': 'pick' }} value="01"/><RadioItem id="radio-02" label="radio 02" value="02"/></RadioGroup>);
        const roots = container.querySelectorAll('[data-sel-role="pick"]');
        expect(roots).toHaveLength(1);
        expect(roots[0]).toHaveAttribute('data-moonstone', 'RadioItem');
    });

    it('should display additional class names', () => {
        const className = 'test';
        const { container } = render(
            <RadioGroup name="test-name">
                <RadioItem className={className} id="radio-01" label="radio 01" value="01"/>
                <RadioItem id="radio-02" label="radio 02" value="02"/>
            </RadioGroup>,
        );
        expect(container.querySelector('.test')).toBeInTheDocument();
        expect(container.querySelector('.test')).toHaveAttribute('data-moonstone', 'RadioItem');
    });

    it('should be disabled when isDisabled is set', () => {
        render(
            <RadioGroup name="test-name">
                <RadioItem id="radio-01" label="radio 01" value="01"/>
                <RadioItem isDisabled id="radio-02" label="radio 02" value="02"/>
            </RadioGroup>,
        );
        expect(screen.getByDisplayValue('02')).toBeDisabled();
    });

    it('should not put aria-readonly on a read-only radio, which does not support it', () => {
        render(
            <RadioGroup name="test-name">
                <RadioItem id="radio-01" label="radio 01" value="01"/>
                <RadioItem isReadOnly id="radio-02" label="radio 02" value="02"/>
            </RadioGroup>,
        );
        expect(screen.getByDisplayValue('02')).not.toHaveAttribute('aria-readonly');
    });

    it('should display the description', () => {
        render(
            <RadioGroup name="test-name">
                <RadioItem description="radio description" id="radio-01" label="radio 01" value="01"/>
                <RadioItem id="radio-02" label="radio 02" value="02"/>
            </RadioGroup>,
        );
        expect(screen.getByText('radio description')).toBeInTheDocument();
    });

    it('should call the onChange of the item and of the group', async () => {
        const user = userEvent.setup();
        const onItemChange = vi.fn();
        const onGroupChange = vi.fn();
        render(
            <RadioGroup defaultValue="02" name="test-name" onChange={onGroupChange}>
                <RadioItem id="radio-01" label="radio 01" value="01" onChange={onItemChange}/>
                <RadioItem id="radio-02" label="radio 02" value="02"/>
            </RadioGroup>,
        );
        await user.click(screen.getByLabelText('radio 01'));
        expect(onItemChange).toHaveBeenCalledTimes(1);
        expect(onGroupChange).toHaveBeenCalledTimes(1);
    });
});

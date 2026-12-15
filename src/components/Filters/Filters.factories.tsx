import { CheckboxGroup, CheckboxItem } from '~/components/CheckboxGroup';
import { Input } from '~/components/Input';

import type { FiltersItem, OptionsFilterParams, TextFilterParams, ToggleFilterParams } from './Filters.types';

/**
 * Builds a filter whose popup is a list of checkboxes. The chip shows the names of the checked options
 */
export const optionsFilter = ({
    options,
    value,
    onChange,
    ...filter
}: OptionsFilterParams): FiltersItem => ({
    ...filter,
    valueLabel: options.filter(option => value.includes(option.value)).map(option => option.label).join(', '),
    onClear: () => onChange([]),
    content: (
        <CheckboxGroup
            name={filter.key}
            onChange={(_event, changed, isChecked) => onChange(isChecked ? [...value, changed] : value.filter(checked => checked !== changed))}
        >
            {options.map(option => (
                <CheckboxItem
                    checked={value.includes(option.value)}
                    id={`${filter.key}-${option.value}`}
                    key={option.value}
                    label={option.label}
                    value={option.value}
                />
            ))}
        </CheckboxGroup>
    ),
});

/**
 * Builds a filter whose popup is a text field. The chip shows the text
 */
export const textFilter = ({
    value,
    onChange,
    ...filter
}: TextFilterParams): FiltersItem => ({
    ...filter,
    valueLabel: value,
    onClear: () => onChange(''),
    content: (
        <Input
            aria-label={filter.label}
            value={value}
            onChange={event => onChange(event.target.value)}
            onClear={() => onChange('')}
        />
    ),
});

/**
 * Builds a filter that is on or off. Its chip is a toggle button, with no popup
 */
export const toggleFilter = ({
    value,
    onChange,
    ...filter
}: ToggleFilterParams): FiltersItem => ({
    ...filter,
    hasValue: value,
    onToggle: () => onChange(!value),
    onClear: () => onChange(false),
});

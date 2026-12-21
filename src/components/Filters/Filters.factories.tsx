import { CheckboxGroup, CheckboxItem } from '~/components/CheckboxGroup';
import { Field } from '~/components/Field';
import { FieldSelector } from '~/components/Field/FieldSelector';
import { DateTimeInput, Input, NumberInput } from '~/components/Input';
import { formatPlainDate } from '~/components/Input/DateTimeInput/calendarHelpers';
import { toPlainDate } from '~/components/Input/utils/temporal';

import type {
    DateFilterParams,
    DateRangeFilterParams,
    FiltersItem,
    NumberFilterParams,
    OptionsFilterParams,
    TextFilterParams,
    ToggleFilterParams,
} from './Filters.types';

/**
 * Builds a filter whose popup is a date field. The chip shows the date as the field does
 */
export const dateFilter = ({
    value,
    locale,
    onChange,
    ...filter
}: DateFilterParams): FiltersItem => ({
    ...filter,
    valueLabel: formatPlainDate(toPlainDate(value), locale),
    onClear: () => onChange(''),
    content: (
        <DateTimeInput
            aria-label={filter.label}
            locale={locale}
            type="date"
            value={value || null}
            onChange={(_event, date) => onChange(date?.toString() ?? '')}
        />
    ),
});

/**
 * Builds a filter whose popup is two date fields, for a period. The chip shows the two dates, or the one that is set after the label of its field
 */
export const dateRangeFilter = ({
    value,
    locale,
    i18n,
    onChange,
    ...filter
}: DateRangeFilterParams): FiltersItem => {
    const fromLabel = i18n?.from || 'From';
    const toLabel = i18n?.to || 'To';
    const from = formatPlainDate(toPlainDate(value.from), locale);
    const to = formatPlainDate(toPlainDate(value.to), locale);
    const oneDate = from ? `${fromLabel} ${from}` : to && `${toLabel} ${to}`;

    return {
        ...filter,
        valueLabel: from && to ? `${from} – ${to}` : oneDate,
        onClear: () => onChange({
            from: '',
            to: '',
        }),
        content: (
            <>
                <Field id={`${filter.key}-from`} label={fromLabel}>
                    <FieldSelector
                        selector={(
                            <DateTimeInput
                                locale={locale}
                                maxDate={value.to || undefined}
                                type="date"
                                value={value.from || null}
                                onChange={(_event, date) => onChange({
                                    ...value,
                                    from: date?.toString() ?? '',
                                })}
                            />
                        )}
                    />
                </Field>
                <Field id={`${filter.key}-to`} label={toLabel}>
                    <FieldSelector
                        selector={(
                            <DateTimeInput
                                locale={locale}
                                minDate={value.from || undefined}
                                type="date"
                                value={value.to || null}
                                onChange={(_event, date) => onChange({
                                    ...value,
                                    to: date?.toString() ?? '',
                                })}
                            />
                        )}
                    />
                </Field>
            </>
        ),
    };
};

/**
 * Builds a filter whose popup is a number field. The chip shows the number
 */
export const numberFilter = ({
    value,
    allowDecimal,
    allowNegative,
    max,
    min,
    separator,
    step,
    onChange,
    ...filter
}: NumberFilterParams): FiltersItem => ({
    ...filter,
    valueLabel: value,
    onClear: () => onChange(''),
    content: (
        <NumberInput
            allowDecimal={allowDecimal}
            allowNegative={allowNegative}
            aria-label={filter.label}
            max={max}
            min={min}
            separator={separator}
            step={step}
            value={value}
            onChange={event => onChange(event.target.value)}
        />
    ),
});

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

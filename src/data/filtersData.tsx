import { CheckboxGroup, CheckboxItem, DateTimeInput, Input } from '~/components';
import { Calendar } from '~/icons';

import type { FiltersGroup, FiltersItem } from '~/components';

export type FiltersDataValues = {
    status: string[];
    author: string;
};

export const filtersData: FiltersItem<FiltersDataValues>[] = [
    {
        key: 'status',
        label: 'Status',
        isDisplayedByDefault: true,
        getValueLabels: status => status,
        selector: ({ value = [], onChange }) => (
            <CheckboxGroup
                aria-label="Status"
                name="status"
                onChange={(_event, status, isChecked) => onChange(isChecked ? [...value, status] : value.filter(other => other !== status))}
            >
                {['published', 'modified'].map(status => (
                    <CheckboxItem checked={value.includes(status)} key={status} label={status} value={status}/>
                ))}
            </CheckboxGroup>
        ),
    },
    {
        key: 'author',
        label: 'Author',
        isDisplayedByDefault: true,
        getValueLabels: author => (author ? [author] : []),
        selector: ({ value = '', onChange }) => <Input aria-label="Author" value={value} onChange={e => onChange(e.target.value)}/>,
    },
];

export type FiltersDataGroupedValues = FiltersDataValues & { date: string };

type GroupedFilters = {
    filters: FiltersItem<FiltersDataGroupedValues, 'dates'>[];
    groups: FiltersGroup<'dates'>[];
};

export const filtersDataGrouped: GroupedFilters = {
    filters: [
        filtersData[0],
        {
            ...filtersData[1],
            isDisplayedByDefault: false,
        },
        {
            key: 'date',
            label: 'Date',
            group: 'dates',
            iconStart: <Calendar/>,
            getValueLabels: date => [date],
            selector: ({ value = null, onChange }) => (
                <DateTimeInput
                    aria-label="Date"
                    locale="en"
                    type="date"
                    value={value}
                    onChange={(_event, date) => onChange(date?.toString())}
                />
            ),
        },
    ] as GroupedFilters['filters'],
    groups: [{
        key: 'dates',
        label: 'Dates',
    }],
};

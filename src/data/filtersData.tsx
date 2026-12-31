import { CheckboxGroup, CheckboxItem, Input } from '~/components';

import type { FiltersItem } from '~/components';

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

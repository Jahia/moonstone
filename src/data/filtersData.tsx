import { Input } from '~/components/Input';
import { Person } from '~/icons';

import type { FiltersItem } from '~/components/Filters';

export const filtersData: FiltersItem[] = [
    { key: 'path', label: 'Path', content: <Input aria-label="Path" placeholder="/sites/digitall/home"/> },
    { key: 'user', label: 'User', isAddable: true, iconStart: <Person/>, content: <Input aria-label="User" placeholder="Walter"/> },
];

export const filtersDataValues: FiltersItem[] = [
    {
        key: 'path',
        label: 'Path',
        valueLabel: '/sites/digitall/home/a-very-long-path/that-ends/with-an-ellipsis-on-the-chip',
        content: <Input aria-label="Path" defaultValue="/sites/digitall/home/a-very-long-path/that-ends/with-an-ellipsis-on-the-chip"/>,
    },
    { key: 'user', label: 'User', isAddable: true, iconStart: <Person/>, valueLabel: 'Walter', content: <Input aria-label="User" defaultValue="Walter"/> },
];

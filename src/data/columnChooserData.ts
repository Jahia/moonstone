import type { ColumnChooserColumn, ColumnChooserGroup } from '~/components/ColumnChooser';

export const columnChooserGroups: ColumnChooserGroup<'article'>[] = [{ key: 'article', label: 'Article fields' }];

export const columnChooserData: ColumnChooserColumn<'article'>[] = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'status', label: 'Status' },
    { key: 'teaser', label: 'Teaser', group: 'article' },
    { key: 'date', label: 'Last modified' },
];

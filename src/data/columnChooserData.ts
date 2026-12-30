import type { ColumnChooserColumn } from '~/components/ColumnChooser';

export const columnChooserData: ColumnChooserColumn[] = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'status', label: 'Status' },
    { key: 'teaser', label: 'Teaser' },
    { key: 'date', label: 'Last modified' },
];

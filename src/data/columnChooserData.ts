import type { ColumnChooserColumn } from '~/components/ColumnChooser';

export const columnChooserData: ColumnChooserColumn[] = [
    { key: 'firstName', label: 'User', isLocked: true },
    { key: 'status', label: 'Status' },
    { key: 'progress', label: 'Progress' },
    { key: 'date', label: 'Date and time of the last login of the user' },
    { key: 'age', label: 'Age' },
];

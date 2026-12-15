import type { ColumnChooserColumn, ColumnChooserGroup } from '~/components/ColumnChooser';

export const columnChooserData: ColumnChooserColumn[] = [
    { key: 'firstName', label: 'User', isLocked: true },
    { key: 'status', label: 'Status' },
    { key: 'progress', label: 'Progress' },
    { key: 'date', label: 'Date' },
];

// The fields of a content list: those of the current content type, and those of every content
export const columnChooserGroupsData: ColumnChooserGroup[] = [
    { key: 'type', label: 'Type specific fields' },
    { key: 'common', label: 'Common fields' },
];

export const columnChooserGroupedData: ColumnChooserColumn[] = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'headline', label: 'Headline', group: 'type' },
    { key: 'teaser', label: 'Teaser', group: 'type' },
    { key: 'image', label: 'Image', group: 'type' },
    { key: 'lastModified', label: 'Last modified', group: 'common' },
    { key: 'modifiedBy', label: 'Modified by', group: 'common' },
    { key: 'publication', label: 'Publication', group: 'common' },
    { key: 'language', label: 'Language', group: 'common' },
];

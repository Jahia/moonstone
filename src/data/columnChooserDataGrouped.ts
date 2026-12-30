import type { ColumnChooserColumn, ColumnChooserGroup } from '~/components/ColumnChooser';

export const columnChooserGroups: ColumnChooserGroup<'article' | 'common'>[] = [
    { key: 'article', label: 'Article fields' },
    { key: 'common', label: 'Common fields' },
];

export const columnChooserDataGrouped: ColumnChooserColumn<'article' | 'common'>[] = [
    { key: 'name', label: 'Name', isLocked: true },
    { key: 'headline', label: 'Headline', group: 'article' },
    { key: 'teaser', label: 'Teaser', group: 'article' },
    { key: 'lastModified', label: 'Last modified', group: 'common' },
    { key: 'publication', label: 'Publication', group: 'common' },
    { key: 'path', label: 'Path' },
];

import type { DataUserFlat } from '~/data/dataTable';

export const filterBarStatuses: DataUserFlat['status'][] = ['published', 'modified', 'new', 'unpublished', 'deleted'];

export type FilterBarDemoFilters = {
    statuses: string[];
    name: string;
    query: string;
};

/** The filtering that a consumer does on its side: the bar only shows the state */
export const filterUsers = (rows: DataUserFlat[], { statuses, name, query }: FilterBarDemoFilters) =>
    rows.filter(row => (statuses.length === 0 || statuses.includes(row.status))
        && (!name || `${row.firstName} ${row.lastName}`.toLowerCase().includes(name.toLowerCase()))
        && (!query || JSON.stringify(row).toLowerCase().includes(query.toLowerCase())));

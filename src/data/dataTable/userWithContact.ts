import { dataColumnsUser } from './columnsUser';
import { tableFlat } from './data';

import type { DataUser } from './columnsUser';
import type { DataTableColumn } from '~/components/DataTable/DataTable.types';

export type DataUserWithContact = DataUser & {
    email: string;
    city: string;
    role: string;
    company: string;
};

const cities = ['Paris', 'Geneva', 'Montreal', 'Brussels', 'Lyon'];
const roles = ['Editor', 'Reviewer', 'Administrator', 'Contributor'];
const companies = ['Jahia Solutions', 'Acme Corporation', 'Globex International', 'Initech'];

export const tableFlatWithContact: DataUserWithContact[] = tableFlat.map((user, index) => ({
    ...user,
    email: `${user.firstName.toLowerCase().replace(/ /g, '.')}@example.com`,
    city: cities[index % cities.length],
    role: roles[index % roles.length],
    company: companies[index % companies.length],
}));

export const dataColumnsUserWithContact: DataTableColumn<DataUserWithContact>[] = [
    ...dataColumnsUser.map(column => ({
        ...column,
        width: '160px',
        isSticky: column.key === 'firstName',
    })),
    { key: 'email', label: 'Email', width: '280px' },
    { key: 'city', label: 'City', width: '160px' },
    { key: 'role', label: 'Role', width: '160px' },
    { key: 'company', label: 'Company', width: '200px' },
];

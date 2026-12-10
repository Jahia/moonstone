import { Collections, Person, SiteWeb } from '~/icons';

import type { DropdownDataOption } from '~/components/Dropdown/Dropdown.types';

export const searchContextInputData: DropdownDataOption[] = [
    {
        label: 'Global users',
        value: 'globalUser',
        iconStart: <Person/>,
    },
    {
        label: 'Media',
        value: 'media',
        iconStart: <Collections/>,
    },
    {
        label: 'Site',
        value: 'site',
        iconStart: <SiteWeb/>,
    },
];

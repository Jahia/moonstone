import React from 'react';

import { Menu, MenuItem } from '~/components/Menu';
import { Separator } from '~/components/Separator';
import { warnOnce } from '~/utils/warnOnce';

import type { FiltersGroup, FiltersItem } from './Filters.types';

const menuPosition = {
    top: 4,
    left: 0,
};

type AddFilterMenuProps = {
    label: string;
    anchorEl: React.MutableRefObject<HTMLButtonElement>;
    filters: ReadonlyArray<FiltersItem<Record<string, unknown>, string>>;
    groups: ReadonlyArray<FiltersGroup>;
    isDisplayed: boolean;
    onAdd: (key: string) => void;
    onClose: () => void;
};

/** The filters that are not in the row, by group. Internal: Filters renders it */
export const AddFilterMenu = ({
    label,
    anchorEl,
    filters,
    groups,
    isDisplayed,
    onAdd,
    onClose,
}: AddFilterMenuProps) => {
    const others = filters.filter(filter => !groups.some(group => group.key === filter.group));
    others.filter(filter => filter.group).forEach(({ key, group }) => {
        warnOnce(`Filters.group.${key}`, `Filters: the group "${group}" of the filter "${key}" does not exist`);
    });
    const sections = [
        ...groups.map(({ key, label: title }) => ({
            title,
            items: filters.filter(filter => filter.group === key),
        })),
        {
            title: null,
            items: others,
        },
    ].filter(({ items }) => items.length > 0);

    return (
        <Menu
            isDisplayed={isDisplayed}
            anchorEl={anchorEl}
            anchorPosition={menuPosition}
            aria-label={label}
            maxHeight="270px"
            onClose={onClose}
        >
            {/* Menu searches in a group by its three children: separator, title, items */}
            {sections.map((section, index) => (
                <div data-option-type="group" key={section.title}>
                    {index > 0 && <Separator/>}
                    {section.title && <MenuItem label={section.title} variant="title"/>}
                    {section.items.map(filter => (
                        <MenuItem
                            isDisabled={filter.isDisabled}
                            iconStart={filter.iconStart}
                            key={filter.key}
                            label={filter.label}
                            onClick={() => onAdd(filter.key)}
                        />
                    ))}
                </div>
            ))}
        </Menu>
    );
};

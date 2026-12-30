import React, { useRef, useState } from 'react';

import { Button } from '~/components/Button';
import { Popover } from '~/components/Popover';
import { shouldIgnoreKey } from '~/hooks';

import type { FiltersItem, FiltersProps } from './Filters.types';

import styles from './Filters.module.scss';

type FilterPopupProps = Pick<FiltersItem<Record<string, unknown>>, 'label' | 'selector' | 'isValid'> & Pick<FiltersProps<object>, 'i18n'> & {
    anchorEl: HTMLElement;
    appliedValue: unknown;
    isChanged: (value: unknown) => boolean;
    onApply: (value: unknown) => void;
    onClose: () => void;
};

/** The popup of one filter, which holds the value until the user applies it. Internal: Filters renders it */
export const FilterPopup = ({
    anchorEl,
    label,
    appliedValue,
    selector,
    isValid,
    isChanged,
    i18n,
    onApply,
    onClose,
}: FilterPopupProps) => {
    // What the user changed, or null: the field then follows the applied value
    const [edit, setEdit] = useState<{ value: unknown } | null>(null);
    // The same value, for a handler that runs before the next render
    const editRef = useRef(edit);
    const value = edit ? edit.value : appliedValue;

    const handleChange = (next: unknown) => {
        editRef.current = { value: next };
        setEdit(editRef.current);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        const field = e.target as HTMLElement;
        // Enter also belongs to a Textarea, a Dropdown, the search of its Menu and an input method
        const isInField = field.matches('input') && !field.closest('[data-moonstone$="Menu"]') && !e.nativeEvent.isComposing;
        if (e.key !== 'Enter' || e.repeat || shouldIgnoreKey(e) || !isInField) {
            return;
        }

        // DateTimeInput and TimeInput give the typed value when they lose the focus
        field.blur();
        field.focus();
        // With no change, Enter stays with the field: it opens the calendar of a DateTimeInput
        if (editRef.current && isChanged(editRef.current.value) && isValid(editRef.current.value)) {
            // The focus returns to the chip at once, and the rest of Enter would press it
            e.preventDefault();
            onApply(editRef.current.value);
        }
    };

    return (
        <Popover anchorEl={anchorEl} title={label} onClose={onClose}>
            {/* oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- catches the Enter that bubbles up from the field */}
            <div className={styles.filters_popup} onKeyDown={handleKeyDown}>
                <div className={styles.filters_selector}>
                    {selector({
                        value,
                        onChange: handleChange,
                    })}
                </div>
                <div className={styles.filters_actions}>
                    <Button label={i18n?.cancelButton || 'Cancel'} onClick={onClose}/>
                    <Button
                        isDisabled={!isValid(value)}
                        color="accent"
                        label={i18n?.applyButton || 'Apply'}
                        onClick={() => onApply(value)}
                    />
                </div>
            </div>
        </Popover>
    );
};

import React from 'react';

type onArrowIncrementationProps = {
    onKeyUp?: React.KeyboardEventHandler;
    ref: React.RefObject<HTMLInputElement>;
    step: number;
    allowNegative: boolean;
    separator?: '.' | ',';
    min?: number;
    max?: number;
};

// The prototype setter bypasses the value tracker of React, so the input event reaches onChange
const writeValue = (element: HTMLInputElement, value: string) => {
    if (element.value === value) {
        return;
    }

    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(element, value);
    // Update uncontrolled input's value in the DOM
    element.defaultValue = value;
    element.dispatchEvent(new Event('input', { bubbles: true }));
};

export const onArrowIncrementation = ({
    ref,
    step,
    allowNegative,
    separator,
    min,
    max,
}:
onArrowIncrementationProps) => {
    const handleKeyUp = (e: React.KeyboardEvent) => {
        const element = ref?.current;

        if (!element) {
            return;
        }

        // Without allowNegative, the field cannot go below 0 even when min is not set
        const lowest = Number.isFinite(min) || allowNegative ? min : 0;

        if ((e.key !== 'ArrowUp' && e.key !== 'ArrowDown') || element.readOnly) {
            return;
        }

        const decimalCount = element.value.split(separator)[1]?.length ?? 0;
        // ParseFloat only works with '.' separator
        const parsedValue = parseFloat(element.value.replace(separator, '.'));
        // An empty field counts as 0
        const isEmpty = Number.isNaN(parsedValue);
        let newValue = isEmpty ? 0 : parsedValue;
        const newStep = Number.isInteger(step) ? step : 1;
        // Round to the typed decimals to avoid floating point errors
        const addToValue = (delta: number) => Number((newValue + delta).toFixed(decimalCount));

        if (e.key === 'ArrowDown' && (newValue > 0 || allowNegative || isEmpty)) {
            e.preventDefault();
            if (Number.isFinite(lowest)) {
                newValue = Math.max(addToValue(-newStep), lowest);
            } else {
                newValue = addToValue(-newStep);
            }
        }

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (Number.isFinite(max)) {
                newValue = Math.min(addToValue(newStep), max);
            } else {
                newValue = addToValue(newStep);
            }
        }

        // From an empty field, ArrowUp cannot land below min
        if (isEmpty && newValue < lowest) {
            newValue = lowest;
        }

        // Keep the typed decimals, except on a bound that has more of them
        const fixedValue = newValue.toFixed(decimalCount);
        const newText = Number(fixedValue) === newValue ? fixedValue : newValue.toString();
        writeValue(element, newText.replace('.', separator));
    };

    return {
        onKeyUp: handleKeyUp,
    };
};

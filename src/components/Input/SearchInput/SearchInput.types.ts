import type { BaseInputProps } from '../BaseInput/BaseInput.types';

export const searchInputVariants = ['outlined', 'ghost'] as const;

export type SearchInputProps = Omit<BaseInputProps, 'isShowClearButton' | 'role' | 'variant' | 'filterFunction' | 'allowDecimal' | 'allowNegative'> & {
    variant?: typeof searchInputVariants[number];
};

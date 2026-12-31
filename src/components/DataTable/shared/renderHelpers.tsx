import React from 'react';

import { Typography } from '~/components';
import { warnOnce } from '~/utils/warnOnce';

type LocaleProp = string | string[];

export type LocaleOptions = {
    value: Date | null | undefined;
    locale?: LocaleProp;
    localeOptions?: Intl.DateTimeFormatOptions;
} | {
    value: number | bigint | null | undefined;
    locale?: LocaleProp;
    localeOptions?: Intl.NumberFormatOptions;
};

export const renderString = (value: string): React.ReactNode => {
    if (typeof value !== 'string') {
        warnOnce('renderString', `renderString expects a string, received: ${typeof value}`);
        return null;
    }

    return value === '' ? null : <Typography isNowrap component="span">{value}</Typography>;
};

export const renderNumber = (
    { value, locale, localeOptions }: Extract<LocaleOptions, { value: number | bigint }>,
): React.ReactNode => {
    if (value === null || value === undefined) {
        return null;
    }

    if (typeof value !== 'number' && typeof value !== 'bigint') {
        warnOnce('renderNumber', `renderNumber expects a number or bigint, received: ${typeof value}`);
        return null;
    }

    const formattedValue = typeof value === 'bigint'
        ? value.toLocaleString(locale, localeOptions as BigIntToLocaleStringOptions)
        : value.toLocaleString(locale, localeOptions);

    return <Typography isNowrap component="span">{formattedValue}</Typography>;
};

export const renderDate = (
    { value, locale, localeOptions }: Extract<LocaleOptions, { value: Date | null | undefined }>,
): React.ReactNode => {
    if (value === null || value === undefined) {
        return null;
    }

    if (!(value instanceof Date)) {
        warnOnce('renderDate', `renderDate expects a Date object, received: ${typeof value}`);
        return null;
    }

    return (
        <Typography isNowrap component="time" dateTime={value.toISOString()}>
            {value.toLocaleDateString(locale, localeOptions)}
        </Typography>
    );
};

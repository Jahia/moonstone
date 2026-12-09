import React from 'react';

import type { ControlledTimezoneSelectorProps } from '../../TimezoneSelector';
import type { BaseInputProps } from '../BaseInput/BaseInput.types';
import type { TimeFormat, TimeInputProps } from '../TimeInput';
import type { InstantInput } from '../utils/temporal';
import type { DateTimeValue, DateTimeValueInput } from './dateTimeValue';
import type { Temporal } from 'temporal-polyfill';
import type { DataAttributes } from '~/types/DataAttributes.types';

/**
 * Selects the component's mode, which fields it renders, and the emitted value type:
 * - `'date'`: calendar only, gives a `Temporal.PlainDate`
 * - `'dateTime'`: calendar and time, gives a `Temporal.PlainDateTime`
 * - `'zonedDateTime'`: calendar, time, and zone, gives a `Temporal.Instant` (the zone is display-only)
 */
export const dateTimeInputVariants = ['ghost', 'outlined'] as const;

export type DateTimeInputType = 'date' | 'dateTime' | 'zonedDateTime';

/**
 * LDML date pattern for the trigger input, overriding the order guessed from `locale`.
 * Supports `yyyy`/`yy`, `MMMM`/`MMM`/`MM`/`M`, `dd`/`d`; other characters are separators.
 * Tokens still render via `Intl` in `locale`, so names stay localized (`'d MMMM yyyy'` in `fr` gives `5 mars 2026`).
 * An invalid pattern (no token, or stray letters such as `'toto'`) falls back to the locale format.
 */
export type DateFormat = string;

/**
 * A calendar date accepted by the bounds / disabled-date props.
 * Accepts a `Temporal.PlainDate` or an ISO date string, such as `'2026-06-19'`.
 */
export type CalendarDate = Temporal.PlainDate | string;

/** A day-of-week index (0 = Sunday, 1 = Monday, … 6 = Saturday). */
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/**
 * A date range to disable in the calendar picker.
 * Both `from` and `to` bounds are inclusive.
 */
export type DisabledDateRange = {
    from: CalendarDate;
    to: CalendarDate;
};

/** I18n labels for the calendar actions of the `DateTimeInput` */
export type DateTimeInputI18n = {
    /**
     * Label for the "Today" shortcut button in the calendar footer
     * @default 'Today'
     */
    todayButton?: string;
    /**
     * Accessible label for the next month button
     * @default 'Go to the next month'
     */
    nextMonth?: string;
    /**
     * Accessible label for the previous month button
     * @default 'Go to the previous month'
     */
    previousMonth?: string;
    /**
     * Label shown before the timezone selector (`type='zonedDateTime'`)
     * @default 'Timezone'
     */
    timezone?: string;
    /**
     * Accessible name of the clear button
     * @default 'Reset'
     */
    clearButton?: string;
    /**
     * aria-label of the time input (`type='dateTime'` or `'zonedDateTime'`), after the name of the date input
     * @default 'Time'
     */
    timeLabel?: string;
    /**
     * aria-label of the AM/PM dropdown (`timeFormat='12h'`)
     * @default 'AM/PM'
     */
    meridiemLabel?: string;
};

export type DateTimeInputTimeInputProps = Omit<TimeInputProps,
    'defaultValue'
    | 'value'
    | 'onChange'
    | 'timeFormat'
    | 'size'
    | 'variant'
    | 'isDisabled'
    | 'isReadOnly'
    | 'focusOnField'
    | 'i18n'
> & DataAttributes;

export type DateTimeInputTimezoneSelectorProps = Omit<ControlledTimezoneSelectorProps,
    'value'
    | 'onChange'
    | 'referenceDate'
    | 'size'
    | 'variant'
    | 'isDisabled'
    | 'isReadOnly'
> & DataAttributes;

/** Props common to every mode of the `DateTimeInput`. */
export type DateTimeInputSharedProps = Omit<BaseInputProps,
    'defaultValue'
    | 'i18n'
    | 'value'
    | 'onChange'
    | 'onClear'
    | 'icon'
    | 'role'
    | 'type'
    | 'min'
    | 'max'
    | 'step'
    | 'filterFunction'
    | 'allowDecimal'
    | 'allowNegative'
    | 'separator'
    | 'disabled'
    | 'readOnly'
> & {
    variant?: typeof dateTimeInputVariants[number];

    /** Lower bound of the calendar (inclusive). Dates before this are disabled. */
    minDate?: CalendarDate;

    /** Upper bound of the calendar (inclusive). Dates after this are disabled. */
    maxDate?: CalendarDate;

    /** Individual dates to disable in the calendar. */
    disabledDates?: CalendarDate[];

    /** Date ranges to disable in the calendar. */
    disabledDateRanges?: DisabledDateRange[];

    /**
     * Days of the week to always disable (0 = Sunday, 1 = Monday, … 6 = Saturday).
     * Example: `[0, 6]` disables every weekend.
     */
    disabledDaysOfWeek?: DayOfWeek[];

    /**
     * BCP 47 locale driving the displayed date, the calendar text, and the first day of the week.
     * Examples: `'fr-FR'`, `'en-US'`, `'de-DE'`.
     * When omitted, it resolves to the browser's locale
     * (`new Intl.DateTimeFormat().resolvedOptions().locale`), applied consistently to all three.
     * When server-rendering, pass an explicit `locale`: the resolved locale differs between server
     * and client, so the rendered date would otherwise mismatch on hydration.
     */
    locale?: Intl.ResolvedDateTimeFormatOptions['locale'];

    /** LDML pattern for the date input, such as `'dd/MM/yyyy'`, overriding the locale order. See {@link DateFormat}. */
    dateFormat?: DateFormat;

    /**
     * The day of the week that starts the calendar week.
     * `0` = Sunday, `1` = Monday, ..., `6` = Saturday.
     * When omitted, it derives from `locale` (falling back to Monday when the locale has no week info).
     */
    weekStartsOn?: DayOfWeek;

    /**
     * Texts of the component, shown on screen or read by screen readers. Translate them with the rest of the UI.
     */
    i18n?: DateTimeInputI18n;

    /** Additional props forwarded to the internal TimeInput (`type='dateTime'` or `'zonedDateTime'`). */
    timeInputProps?: DateTimeInputTimeInputProps;

    /** Additional props forwarded to the internal TimezoneSelector (`type='zonedDateTime'`). */
    timezoneSelectorProps?: DateTimeInputTimezoneSelectorProps;
};

/**
 * Value props for a given emitted Temporal value `V`, parameterized over the two modes.
 * Inputs also accept an ISO string. When `value` is passed the component is controlled and
 * `onChange` is required; otherwise it's uncontrolled (`defaultValue`). This mirrors the
 * library's controlled/uncontrolled pattern and makes the controlled contract a type error
 * to break.
 */
type Controlled<V, I = V | string> = {
    /** Controlled value (Temporal instance or ISO string). Requires `onChange`. */
    value: I | null;
    onChange: (event: React.SyntheticEvent, value: V | null) => void;
    defaultValue?: never;
};

type Uncontrolled<V, I = V | string> = {
    value?: never;
    /** Initial value in uncontrolled mode (Temporal instance or ISO string). */
    defaultValue?: I | null;
    /** Fired when the selected value changes. */
    onChange?: (event: React.SyntheticEvent, value: V | null) => void;
};

type ControlMode<V, I = V | string> = Controlled<V, I> | Uncontrolled<V, I>;

/** `type='date'`: value is a `Temporal.PlainDate` (or ISO date string). */
type DateModeProps = {
    type: 'date';
    timeFormat?: never;
} & ControlMode<Temporal.PlainDate>;

/** `type='dateTime'`: value is a `Temporal.PlainDateTime` (or ISO date-time string). */
type DateTimeModeProps = {
    type: 'dateTime';
    /**
     * Display format for the time input.
     * Only affects display; the emitted value's time component is unaffected.
     * @default '24h'
     */
    timeFormat?: TimeFormat;
} & ControlMode<Temporal.PlainDateTime>;

/**
 * `type='zonedDateTime'`: value is a `Temporal.Instant` (or ISO instant string such as
 * `'2026-06-19T12:30:00Z'`); it carries no zone. The timezone selector only picks the zone the
 * instant is displayed in: changing it re-projects the date and time without emitting `onChange`.
 */
type ZonedModeProps = {
    type: 'zonedDateTime';
    /**
     * Display format for the time input.
     * Only affects display; the emitted value's time component is unaffected.
     * @default '24h'
     */
    timeFormat?: TimeFormat;
    /**
     * IANA timezone the value is initially displayed in, such as `'Europe/Paris'`.
     * Uncontrolled: the user can switch it from the timezone selector. An unknown zone is ignored.
     * @default the browser's timezone
     */
    defaultTimezone?: string;
} & ControlMode<Temporal.Instant, InstantInput>;

export type DateTimeInputProps = DateTimeInputSharedProps & (DateModeProps | DateTimeModeProps | ZonedModeProps);

/**
 * @internal Implementation props shared by the controlled/uncontrolled variants. The
 * discriminated public union is bridged onto this broadened shape in the dispatcher.
 */
export type DateTimeInputImplProps = DateTimeInputSharedProps & {
    type: DateTimeInputType;
    timeFormat?: TimeFormat;
    defaultTimezone?: string;
    onChange?: (event: React.SyntheticEvent, value: DateTimeValue | null) => void;
};

export type ControlledDateTimeInputProps = DateTimeInputImplProps & {
    value: DateTimeValueInput;
};

export type UncontrolledDateTimeInputProps = DateTimeInputImplProps & {
    defaultValue?: DateTimeValueInput;
};

export type { TimeFormat } from '../TimeInput';

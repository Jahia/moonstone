import { useState } from 'react';
import { screen, userEvent, within } from 'storybook/test';
import { Temporal } from 'temporal-polyfill';

import { DateTimeInput } from './DateTimeInput';
import markdownNotes from './DateTimeInput.md?raw';
import { baseInputSizes } from '~/components/Input/BaseInput/BaseInput.types';

import type { DateTimeInputProps } from './DateTimeInput.types';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { SyntheticEvent } from 'react';

import '~/__storybook__/storybook.scss';

// Fixed so the rendered snapshots stay stable across runs (stories double as visual tests).
const baseDate = Temporal.PlainDate.from('2026-03-30');

const meta = {
    title: 'Components/DateTimeInput',
    component: DateTimeInput,
    tags: ['beta', 'interactive', 'combobox'],
    parameters: {
        layout: 'centered',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'A date to capture, with optional time and timezone.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        'aria-label': 'Date',
        'locale': 'en',
        'defaultValue': baseDate, // Fixed (not the default "now") so the snapshot stays stable.
    },
} satisfies Meta<typeof DateTimeInput>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        'type': 'date',
        'aria-label': 'Publication date',
    },
} satisfies Story;

export const OverviewGhost = {
    args: {
        'type': 'date',
        'aria-label': 'Publication date',
        'variant': 'ghost',
    },
    render: args => (
        <section className="storyGrid">
            <DateTimeInput {...args} data-state="default"/>
            <DateTimeInput {...args} data-state="hover"/>
            <DateTimeInput {...args} data-state="active"/>
            <DateTimeInput {...args} data-state="focus-visible"/>
            <DateTimeInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="DateTimeInput"]:has([data-state="hover"]) > div > :first-child',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const OverviewOutlined = {
    args: {
        'type': 'date',
        'aria-label': 'Publication date',
    },
    render: args => (
        <section className="storyGrid">
            <DateTimeInput {...args} data-state="default"/>
            <DateTimeInput {...args} data-state="hover"/>
            <DateTimeInput {...args} data-state="active"/>
            <DateTimeInput {...args} data-state="focus-visible"/>
            <DateTimeInput {...args} isDisabled data-state="disabled"/>
        </section>
    ),
    parameters: {
        pseudo: {
            hover: '[data-moonstone="DateTimeInput"]:has([data-state="hover"]) > div > :first-child',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;

export const Sizes = {
    args: {
        'type': 'date',
        'aria-label': 'Publication date',
    },
    render: args => (
        <section className="storyGrid">
            {baseInputSizes.map(size => <DateTimeInput key={size} {...args} size={size}/>)}
        </section>
    ),
} satisfies Story;

export const Controlled = {
    tags: ['!test-visual'],
    args: {
        'type': 'date',
        'aria-label': 'Publication date',
    },
    render: ({ defaultValue: _defaultValue, ...args }: Extract<DateTimeInputProps, { type: 'date' }>) => {
        const [value, setValue] = useState<Temporal.PlainDate | string | null>('2026-03-30');

        return <DateTimeInput {...args} value={value} onChange={(_event: SyntheticEvent, nextValue: Temporal.PlainDate | null) => setValue(nextValue)}/>;
    },
    name: 'Controlled',
} satisfies Story;

// `dateFormat` fixes the input order (US month-first); `locale` independently keeps the
// calendar text French — without it, French would default to day-first (`30/03/2026`).
export const CustomDateFormat = {
    args: {
        type: 'date',
        locale: 'fr',
        dateFormat: 'MM/dd/yyyy',
        i18n: {
            todayButton: 'Aujourd\'hui',
            nextMonth: 'Mois suivant',
            previousMonth: 'Mois précédent',
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('textbox', { name: 'Date' }));
        await screen.findByRole('grid');
    },
    name: 'Custom Date Format',
} satisfies Story;

export const DateTimeWithTimezone = {
    args: {
        type: 'zonedDateTime',
        defaultValue: baseDate.toPlainDateTime().toZonedDateTime('Europe/Paris').toInstant(),
        defaultTimezone: 'Europe/Paris',
        size: 'big',
        locale: 'fr',
        i18n: {
            todayButton: 'Aujourd\'hui',
            nextMonth: 'Mois suivant',
            previousMonth: 'Mois précédent',
        },
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('textbox', { name: 'Date' }));
        await screen.findByRole('grid');
    },
    name: 'Date Time With Timezone',
} satisfies Story;

export const DateTimeWithTimezone12h = {
    args: {
        type: 'zonedDateTime',
        timeFormat: '12h',
        defaultValue: baseDate.toPlainDateTime(Temporal.PlainTime.from('23:56')).toZonedDateTime('Europe/Paris').toInstant(),
        defaultTimezone: 'Europe/Paris',
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('textbox', { name: 'Date' }));
        await screen.findByRole('grid');
    },
    name: 'Date Time With Timezone 12h',
} satisfies Story;

export const DisabledDates = {
    args: {
        type: 'date',
        minDate: '2026-03-28',
        maxDate: '2026-04-05',
        disabledDates: ['2026-03-30'],
        defaultValue: '2026-03-30',
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('textbox', { name: 'Date' }));
        await screen.findByRole('grid');
    },
    name: 'Disabled Dates',
} satisfies Story;

export const DisabledWeekends = {
    args: {
        type: 'date',
        disabledDaysOfWeek: [0, 6],
        locale: 'fr',
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('textbox', { name: 'Date' }));
        await screen.findByRole('grid');
    },
    name: 'Disabled Weekends',
} satisfies Story;

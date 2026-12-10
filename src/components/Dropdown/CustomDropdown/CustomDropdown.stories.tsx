import React, { useState } from 'react';
import { action } from 'storybook/actions';
import { screen, userEvent, within } from 'storybook/test';

import { CustomDropdown } from './CustomDropdown';
import markdownNotes from './CustomDropdown.md?raw';
import { Button, CardSelector, Chip, Dropdown, EmptyCardSelector, Field, FieldBoolean, FieldSelector, Fieldset, Input, MenuItem, RadioGroup, RadioItem, Separator, Textarea, Typography } from '~/components';
import { File } from '~/icons';
import * as icons from '~/icons/components';

import type { CustomDropdownProps } from './CustomDropdown.types';
import type { StoryObj } from '@storybook/react-vite';

export default {
    title: 'Components/CustomDropdown',
    component: CustomDropdown,
    tags: ['beta', 'interactive', 'combobox'],

    parameters: {
        layout: 'centered',
        componentSubtitle: 'Opens a menu of custom content from a button.',
        docs: { description: { component: markdownNotes } },
    },
};

const TemplateSimple = (args: CustomDropdownProps & { ariaLabel?: string }) => {
    const {
        label,
        icon,
        size,
        variant,
        isDisabled,
        isLoading,
        className,
        children,
    } = args;

    return (
        <CustomDropdown
            isDisabled={isDisabled}
            isLoading={isLoading}
            aria-label={args.ariaLabel || label}
            className={className}
            icon={icon}
            label={label}
            size={size}
            variant={variant}
            onBlur={action('onblur')}
            onFocus={action('onfocus')}
        >
            {children}
        </CustomDropdown>
    );
};

type Story = StoryObj<CustomDropdownProps & { ariaLabel?: string }>;

export const IconButtonWithText = {

    render: TemplateSimple,
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'text dropdown' }));
        await screen.findByRole('list');
    },

    args: {
        label: '',
        icon: <icons.Love/>,
        size: 'default',
        variant: 'ghost',
        isDisabled: false,
        isLoading: false,
        ariaLabel: 'text dropdown',
        children: (
            <Typography style={{ maxWidth: '200px' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Mauris porta tortor in erat pulvinar, non laoreet est tempus.
                Nulla scelerisque molestie tempor. Vestibulum ullamcorper ultrices dui quis hendrerit.
                Donec nec elit nunc. Aliquam vitae magna dictum, pharetra velit sit amet, tincidunt neque.
                Nullam dui magna, pharetra a leo non, pellentesque viverra odio. Mauris eget porttitor arcu.
                Vivamus dignissim vitae lectus nec vulputate. Sed euismod in sem feugiat finibus.
                Pellentesque pellentesque eget eros at feugiat. Mauris commodo ullamcorper eros, lacinia molestie nulla tristique id.
                Donec nec tortor enim. Donec sit amet blandit est, a blandit lectus. Donec semper nisi sit amet finibus ultrices.
                Morbi varius a mauris vel posuere. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
            </Typography>
        ),
    },
} satisfies Story;

export const Form = {

    render: TemplateSimple,
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Dropdown with form' }));
        await screen.findByRole('list');
    },

    args: {
        label: 'Dropdown with form',
        variant: 'outlined',
        isDisabled: false,
        isLoading: false,
        children: (
            <Fieldset id="form" label="Form">
                <Field
                    buttons={<><Button icon={<icons.Add/>} label="Add"/><Button aria-label="More actions" icon={<icons.MoreVert/>} variant="ghost"/></>}
                    chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>}
                    helper="information"
                    id="field-multiple"
                    label="Field"
                >
                    <>
                        <FieldSelector buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                        <FieldSelector buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                        <FieldSelector buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                    </>
                </Field>
                <FieldBoolean
                    buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>} variant="ghost"/>}
                    chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>}
                    helper="information"
                    id="field-boolean"
                    label="Field Boolean"
                />
                <Field
                    buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>} variant="ghost"/>}
                    chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>}
                    helper="information"
                    id="field-dropdown"
                    label="Field"
                >
                    <FieldSelector
                        selector={(
                            <Dropdown
                                className="flexFluid"
                                data={[
                                    {
                                        label: 'option 1',
                                        value: '1',
                                    },
                                    {
                                        label: 'option 2',
                                        value: '2',
                                    },
                                    {
                                        label: 'option 3 with very long long label label label label label label label label',
                                        value: '3',
                                    },
                                ]}
                                label="Input value"
                                value=""
                                variant="outlined"
                            />
                        )}
                    />
                </Field>
                <Field
                    hasError
                    buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>} variant="ghost"/>}
                    chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>}
                    errorMessage="There is an error"
                    helper="information"
                    id="field-textarea"
                    label="Field"
                >
                    <FieldSelector selector={<Textarea id="moonstone-textarea" placeholder="Input value"/>}/>
                </Field>
                <Field chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>} helper="information" id="field-radio" label="Field">
                    <FieldSelector selector={<RadioGroup name="radio"><RadioItem id="radio1" label="Yes" value="Yes"/><RadioItem id="radio2" label="No" value="No"/></RadioGroup>}/>
                </Field>
                <Field
                    buttons={<Button aria-label="More actions" icon={<icons.MoreVert/>} variant="ghost"/>}
                    chips={<><Chip color="accent" label="Required"/><Chip icon={<icons.Language/>} label="Shared by all languages"/></>}
                    helper="information"
                    id="field-cardselectors"
                    label="Field"
                >
                    <>
                        <FieldSelector
                            buttons={<Button aria-label="Remove" icon={<icons.Close/>}/>}
                            selector={(
                                <CardSelector
                                    displayName="Item name"
                                    id="cardSelector1"
                                    information="information"
                                    systemName="system name"
                                    thumbnailType="icon"
                                />
                            )}
                        />
                        <FieldSelector
                            buttons={<Button aria-label="Remove" icon={<icons.Close/>}/>}
                            selector={(
                                <CardSelector
                                    displayName="Item name"
                                    id="cardSelector2"
                                    information="information"
                                    systemName="system name"
                                    thumbnailType="icon"
                                />
                            )}
                        />
                        <FieldSelector selector={<EmptyCardSelector iconStart={<File/>} id="emptyCardSelector" label="Add item"/>}/>
                    </>
                </Field>
            </Fieldset>
        ),
    },
} satisfies Story;

export const WithButtons = {
    render: (args: CustomDropdownProps) => {
        const [labelState, setLabelState] = useState(args.label);
        const {
            label = 'Dropdown with buttons',
            icon = <icons.Widgets/>,
            size = 'default',
            variant = 'ghost',
            isDisabled = false,
            isLoading = false,
            children = (
                <>
                    <Button label="Valeur 1" onClick={() => setLabelState('Valeur 1')}/>
                    <Button label="Valeur 2" onClick={() => setLabelState('Valeur 2')}/>
                </>
            ),
        } = args;

        return (
            <CustomDropdown
                isDisabled={isDisabled}
                isLoading={isLoading}
                icon={icon}
                label={labelState || label}
                size={size}
                variant={variant}
                onBlur={action('onblur')}
                onFocus={action('onfocus')}
            >
                {children}
            </CustomDropdown>
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Dropdown with buttons' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const MultipleChoices = {
    render: (args: CustomDropdownProps) => {
        const [choices, setChoices] = useState([]);
        const {
            label = 'Dropdown with buttons',
            icon = <icons.Widgets/>,
            size = 'default',
            variant = 'ghost',
            isDisabled = false,
            isLoading = false,
            children =
            // eslint-disable-next-line react/jsx-indent
                <>
                    <Button label="Valeur 1" onClick={() => setChoices([...choices, 'Valeur 1'])}/>
                    <Button label="Valeur 2" onClick={() => setChoices([...choices, 'Valeur 2'])}/>
                    <Button label="Valeur 3" onClick={() => setChoices([...choices, 'Valeur 3'])}/>
                    <Button label="Valeur 4" onClick={() => setChoices([...choices, 'Valeur 4'])}/>
                </>,
        } = args;

        return (
            <CustomDropdown
                isDisabled={isDisabled}
                isLoading={isLoading}
                icon={icon}
                label={choices.length > 0 ? choices.toString() : label}
                size={size}
                variant={variant}
                onBlur={action('onblur')}
                onFocus={action('onfocus')}
            >
                {children}
            </CustomDropdown>
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Dropdown with buttons' }));
        await screen.findByRole('list');
    },
} satisfies Story;

export const SortingDropdown = {
    render: (args: CustomDropdownProps) => {
        const {
            label = 'Sorting dropdown',
            icon = 'Love',
            size = 'default',
            variant = 'outlined',
            isDisabled = false,
            isLoading = false,
            className,
        } = args;

        const firstDropdownData = [
            { value: '1', label: 'Status' },
            { value: '2', label: 'Name' },
            { value: '3', label: 'Content type' },
            { value: '4', label: 'Last modified' },
            { value: '5', label: 'Created at' },
        ];

        const secondDropdownData = [
            { value: 'asc', label: 'Ascending (A-Z)', icon: 'ArrowDown' },
            { value: 'desc', label: 'Descending (Z-A)', icon: 'ArrowUp' },
        ];

        const [sortValue, setSortValue] = useState('4');
        const [directionValue, setDirectionValue] = useState('asc');

        const onValueChange = (item: { value: string; label: string }) => {
            setSortValue(item.value);
        };

        const onIconChange = (item: { value: string; label: string; icon: string }) => {
            setDirectionValue(item.value);
        };

        const iconElement = () => {
            if (typeof directionValue === 'string') {
                const IconComponent = directionValue ? icons[secondDropdownData.find(item => item.value === directionValue)?.icon as keyof typeof icons] : icons[icon as keyof typeof icons];
                return IconComponent ? React.createElement(IconComponent) : undefined;
            }

            return directionValue;
        };

        return (
            <CustomDropdown
                isDisabled={isDisabled}
                isLoading={isLoading}
                className={className}
                icon={iconElement()}
                label={firstDropdownData.find(item => item.value === sortValue).label || label}
                size={size}
                variant={variant}
                onBlur={action('onblur')}
                onFocus={action('onfocus')}
            >
                <MenuItem label="Sort by" variant="title"/>
                <Dropdown
                    data={firstDropdownData}
                    value={sortValue}
                    variant="outlined"
                    onChange={(e, item: { value: string; label: string }) => {
                        onValueChange(item);
                    }}
                />
                <Separator spacing="medium"/>
                <MenuItem label="Direction" variant="title"/>
                <Dropdown
                    data={secondDropdownData}
                    value={directionValue}
                    variant="outlined"
                    onChange={(e, item: { value: string; label: string; icon: string }) => {
                        onIconChange(item);
                    }}
                />
            </CustomDropdown>
        );
    },
    play: async ({ canvasElement }) => {
        await userEvent.click(within(canvasElement).getByRole('button', { name: 'Last modified' }));
        await screen.findByRole('list');
    },
} satisfies Story;

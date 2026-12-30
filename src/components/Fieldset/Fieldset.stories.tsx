import markdownNotes from './Fieldset.md?raw';
import { Fieldset } from './index';
import { Field, FieldBoolean, FieldSelector } from '~/components';
import { Button, CardSelector, Chip, Dropdown, EmptyCardSelector, Input, RadioGroup, RadioItem, Textarea } from '~/components';
import { dropdownData } from '~/data';
import { Add, Close, File, Language, MoreVert } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Fieldset',
    component: Fieldset,
    tags: ['beta'],

    parameters: {
        layout: 'padded',
        actions: { argTypesRegex: '^on.*' },
        componentSubtitle: 'Related fields grouped under one heading.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        buttons: {
            control: false,
        },
        children: {
            control: false,
        },
    },
} satisfies Meta<typeof Fieldset>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: {
        id: 'seo',
        label: 'SEO settings',
        children: (
            <>
                <Field id="seo-title" label="Page title">
                    <FieldSelector selector={<Input/>}/>
                </Field>
                <FieldBoolean id="seo-indexing" label="Allow indexing"/>
            </>
        ),
    },
} satisfies Story;

export const Overview = {
    args: {
        id: 'seo',
        label: 'SEO settings',
        children: (
            <>
                <Field id="seo-title" label="Page title">
                    <FieldSelector selector={<Input/>}/>
                </Field>
                <FieldBoolean id="seo-indexing" label="Allow indexing"/>
            </>
        ),
        helper: 'Fieldset information',
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
    },
    render: args => (
        <section className="storyGrid">
            <Fieldset {...args}/>
        </section>
    ),
} satisfies Story;

export const MultipleFields = {
    // The fields are wider than the 414 px of the tester iframe
    parameters: { visual: { width: 520 } },
    args: {
        id: 'seo',
        label: 'Fieldset',
        buttons: <Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>,
        helper: 'Fieldset information',
        children:
    <>
        <Field
            buttons={<><Button icon={<Add/>} label="Add"/><Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/></>}
            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
            helper="information"
            id="field-multiple"
            label="Field"
        >
            <>
                <FieldSelector buttons={<Button aria-label="More actions" icon={<MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                <FieldSelector buttons={<Button aria-label="More actions" icon={<MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
                <FieldSelector buttons={<Button aria-label="More actions" icon={<MoreVert/>}/>} selector={<Input placeholder="Input value" size="big"/>}/>
            </>
        </Field>
        <FieldBoolean
            buttons={<Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>}
            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
            helper="information"
            id="field-boolean"
            label="Field Boolean"
        />
        <Field
            buttons={<Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>}
            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
            helper="information"
            id="field-dropdown"
            label="Field"
        >
            <FieldSelector
                selector={(
                    <Dropdown
                        className="flexFluid"
                        data={dropdownData}
                        label="Input value"
                        value=""
                        variant="outlined"
                    />
                )}
            />
        </Field>
        <Field
            hasError
            buttons={<Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>}
            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
            errorMessage="There is an error"
            helper="information"
            id="field-textarea"
            label="Field"
        >
            <FieldSelector selector={<Textarea id="moonstone-textarea" placeholder="Input value"/>}/>
        </Field>
        <Field chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>} helper="information" id="field-radio" label="Field">
            <FieldSelector selector={<RadioGroup name="radio"><RadioItem id="radio1" label="Yes" value="Yes"/><RadioItem id="radio2" label="No" value="No"/></RadioGroup>}/>
        </Field>
        <Field
            buttons={<Button aria-label="More actions" icon={<MoreVert/>} variant="ghost"/>}
            chips={<><Chip color="accent" label="Required"/><Chip icon={<Language/>} label="Shared by all languages"/></>}
            helper="information"
            id="field-cardselectors"
            label="Field"
        >
            <>
                <FieldSelector
                    buttons={<Button aria-label="Remove" icon={<Close/>}/>}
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
                    buttons={<Button aria-label="Remove" icon={<Close/>}/>}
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
    </>,
    },
} satisfies Story;

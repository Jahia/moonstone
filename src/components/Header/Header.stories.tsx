import markdownNotes from './Header.md?raw';
import { Header } from './index';
import {
    Breadcrumb,
    BreadcrumbItem,
    Button,
    Chip,
    Dropdown,
    Tab,
    TabItem,
} from '~/components';
import { dropdownData } from '~/data';
import { ViewGrid, ViewList } from '~/icons';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Header',
    component: Header,
    parameters: {
        componentSubtitle: 'The top of a page: its title and main actions.',
        docs: { description: { component: markdownNotes } },
    },
    argTypes: {
        title: {
            table: {
                type: {
                    summary: 'string',
                },
            },
        },
        search: {
            control: { disable: true },
        },
        mainActions: {
            control: { disable: true },
        },
        contentType: {
            table: {
                type: {
                    summary: '<Chip/>',
                },
            },
            control: { disable: true },
        },
        status: {
            table: {
                type: {
                    summary: '<Chip/>',
                },
            },
            control: { disable: true },
        },
        breadcrumb: {
            table: {
                type: {
                    summary: '<Breadcrumb/>',
                },
            },
            control: { disable: true },
        },
        toolbarLeft: { control: { disable: true } },
        toolbarRight: { control: { disable: true } },
    },
} satisfies Meta<typeof Header>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { title: 'About us' },
} satisfies Story;

export const Overview = {
    args: {
        title: 'About us',
        search: (
            <Button
                label="Search"
                size="big"
                variant="ghost"
            />
        ),
        mainActions: [
            <Button
                key="1"
                label="Secondary"
                size="big"
                variant="outlined"
            />,
            <Button
                color="accent"
                key="2"
                label="Primary"
                size="big"
            />,
        ],
        status: [
            <Chip key="1" label="status A"/>,
            <Chip color="warning" key="2" label="status B"/>,
        ],
        breadcrumb: [
            <Breadcrumb key="1">
                <BreadcrumbItem label="item 01"/>
                <BreadcrumbItem label="item 02"/>
                <BreadcrumbItem label="item 03"/>
                <BreadcrumbItem label="item 04"/>
                <BreadcrumbItem label="item 05"/>
            </Breadcrumb>,
        ],
        contentType: <Chip label="Page"/>,
        toolbarLeft: [
            <Dropdown
                data={dropdownData}
                key="1"
                label="Dropdown"
                size="small"
                value={dropdownData[0].value}
                variant="ghost"
            />,
            <Tab key="2">
                <TabItem isSelected label="Tab 1"/>
                <TabItem label="Tab 2"/>
            </Tab>,
            <Button
                key="3"
                label="Action 01"
                variant="ghost"
            />,
            <Button
                key="4"
                label="Action 02"
                variant="ghost"
            />,
        ],
        toolbarRight: [
            <Button
                aria-label="Grid view"
                icon={<ViewGrid/>}
                key="1"
                variant="ghost"
            />,
            <Button
                aria-label="List view"
                icon={<ViewList/>}
                key="2"
                variant="ghost"
            />,
        ],
    },
    render: args => (
        <section className="storyGrid">
            <Header {...args}/>
        </section>
    ),
} satisfies Story;

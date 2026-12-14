import { SearchInput } from './index';
import markdownNotes from './SearchInput.md?raw';

import type { SearchInputProps } from './SearchInput.types';
import type { Meta, StoryFn } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

export default {
    title: 'Components/SearchInput',
    component: SearchInput,
    tags: ['interactive'],
    decorators: [
        StoryCmp => (
            <div style={{ width: '50vw' }}>
                <StoryCmp/>
            </div>
        ),
    ],
    parameters: {
        layout: 'centered',
        componentSubtitle: 'A text field for search queries.',
        docs: { description: { component: markdownNotes } },
    },
    args: {
        placeholder: 'Search and press Enter',
    },
    argTypes: {
        onChange: { action: 'onChange' },
        onClick: { action: 'onClick' },
        onBlur: { action: 'onBlur' },
        onFocus: { action: 'onFocus' },
    },
} as Meta<typeof SearchInput>;

const Template: StoryFn<SearchInputProps> = args => (
    <section className="storyWrapper">
        <SearchInput {...args}/>
    </section>
);

export const Search = {
    render: Template,
};

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Profiler, useState } from 'react';

import { dateFilter, dateRangeFilter, Filters, numberFilter, optionsFilter, textFilter, toggleFilter } from './index';
import { Input } from '~/components';

import type { FiltersProps } from './index';

type FilterSetup = { key: string; label: string; isAddable?: boolean };

// The setup of the issue: Date displayed by default, User and Action added with Add filter
const issueSetup: FilterSetup[] = [
    { key: 'date', label: 'Date' },
    { key: 'user', label: 'User', isAddable: true },
    { key: 'action', label: 'Action', isAddable: true },
];

type TestFiltersProps = Partial<FiltersProps> & {
    setup?: FilterSetup[];
    initialValues?: Record<string, string>;
    hasClearAll?: boolean;
};

// The values belong to the consumer, as in a product
const TestFilters = ({
    setup = issueSetup, initialValues = {}, hasClearAll = false, ...props
}: TestFiltersProps) => {
    const [values, setValues] = useState(initialValues);
    const setValue = (key: string, value: string) => setValues(previous => ({ ...previous, [key]: value }));

    return (
        <Filters
            filters={setup.map(filter => ({
                ...filter,
                valueLabel: values[filter.key],
                onClear: () => setValue(filter.key, ''),
                content: <Input aria-label={filter.label} value={values[filter.key] ?? ''} onChange={e => setValue(filter.key, e.target.value)}/>,
            }))}
            onClearAll={hasClearAll ? () => setValues({}) : undefined}
            {...props}
        />
    );
};

// A product that loads its data: the clear shows a loading state, then the value leaves
const TestAsyncClear = () => {
    const [path, setPath] = useState('/sites');
    const [isLoading, setIsLoading] = useState(false);

    return (
        <Filters
            aria-busy={isLoading}
            filters={[{
                key: 'path',
                label: 'Path',
                valueLabel: path,
                content: 'x',
                onClear: () => {
                    setIsLoading(true);
                    setTimeout(() => setPath(''), 0);
                },
            }]}
        />
    );
};

const addFilter = async (user: ReturnType<typeof userEvent.setup>, label: string) => {
    await user.click(screen.getByRole('button', { name: 'Add filter' }));
    // The hidden chips are not rendered, so this name is an item of the menu
    await user.click(screen.getByText(label));
};

describe('Filters', () => {
    it('should display additional attributes, and name itself after them', () => {
        render(<TestFilters data-custom="test" data-moonstone="Foo" data-testid="filters"/>);
        expect(screen.getByTestId('filters')).toHaveAttribute('data-custom', 'test');
        expect(screen.getByTestId('filters')).toHaveAttribute('data-moonstone', 'Filters');
    });

    it('should show the chips displayed by default and Add filter', () => {
        render(<TestFilters/>);
        expect(screen.getByRole('button', { name: 'Date' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'User' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toBeEnabled();
    });

    it('should add a filter from the Add filter menu and open its popup', async () => {
        const user = userEvent.setup();
        render(<TestFilters/>);

        await user.click(screen.getByRole('button', { name: 'Add filter' }));
        expect(screen.getByText('Action')).toBeInTheDocument();
        await user.click(screen.getByText('User'));

        // Case 2 of the issue: the User chip comes after the Date chip, and its popup opens
        const userChip = screen.getByRole('button', { name: 'User' });
        expect(userChip).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('button', { name: 'Date' }).compareDocumentPosition(userChip) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByRole('dialog', { name: 'User' })).toBeInTheDocument();

        await user.type(screen.getByRole('textbox', { name: 'User' }), 'r');
        expect(screen.getByRole('button', { name: 'User: r' })).toBeInTheDocument();
        expect(screen.getByRole('textbox', { name: 'User' })).toHaveFocus();
    });

    it('should remove an added filter that closes with no value, and give the focus to Add filter', async () => {
        const user = userEvent.setup();
        render(<TestFilters/>);

        await addFilter(user, 'User');
        // The focus enters the popup one frame after it opens
        await waitFor(() => expect(screen.getByRole('dialog')).toContainElement(document.activeElement as HTMLElement));
        await user.keyboard('{Escape}');

        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'User' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveFocus();

        // Case 3 of the issue: the menu lists the filter again
        await user.click(screen.getByRole('button', { name: 'Add filter' }));
        expect(screen.getByText('User')).toBeInTheDocument();
    });

    it('should keep an added filter that has a value, and give the focus to its chip', async () => {
        const user = userEvent.setup();
        render(<TestFilters/>);

        await addFilter(user, 'User');
        await user.type(screen.getByRole('textbox', { name: 'User' }), 'root');
        await user.keyboard('{Escape}');

        expect(screen.getByRole('button', { name: 'User: root' })).toHaveFocus();
    });

    it('should close the open popup when another chip opens', async () => {
        const user = userEvent.setup();
        render(<TestFilters initialValues={{ user: 'root' }}/>);

        await user.click(screen.getByRole('button', { name: 'Date' }));
        await user.click(screen.getByRole('button', { name: 'User: root' }));

        expect(screen.getByRole('dialog', { name: 'User' })).toBeInTheDocument();
        expect(screen.queryByRole('dialog', { name: 'Date' })).not.toBeInTheDocument();
    });

    it('should clear a filter with its clear button, and give the focus to its chip', async () => {
        const user = userEvent.setup();
        render(<TestFilters initialValues={{ date: '2026' }}/>);

        await user.click(screen.getByRole('button', { name: 'Clear the Date filter' }));
        expect(screen.getByRole('button', { name: 'Date' })).toHaveFocus();
        expect(screen.queryByRole('button', { name: 'Clear the Date filter' })).not.toBeInTheDocument();
    });

    it('should give the focus to Add filter after the clear of an added chip', async () => {
        const user = userEvent.setup();
        render(<TestFilters initialValues={{ user: 'root', action: 'Published' }}/>);
        expect(screen.getByRole('button', { name: 'Add filter' })).toBeDisabled();

        await user.click(screen.getByRole('button', { name: 'Clear the User filter' }));
        expect(screen.queryByRole('button', { name: /User/ })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveFocus();
    });

    it('should show no clear button without onClear, and name the clear button after the filter', () => {
        render(
            <Filters
                filters={[
                    { key: 'date', label: 'Date', valueLabel: '2026', content: 'x' },
                    { key: 'path', label: 'Path', valueLabel: '/sites', content: 'x', onClear: () => undefined },
                ]}
            />,
        );
        expect(screen.queryByRole('button', { name: 'Clear the Date filter' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Clear the Path filter' })).toBeInTheDocument();
    });

    it('should disable Add filter when every filter is shown, and show none when no filter is addable', () => {
        const { rerender } = render(<TestFilters initialValues={{ user: 'root', action: 'Published' }}/>);
        expect(screen.getByRole('button', { name: 'Add filter' })).toBeDisabled();

        rerender(<TestFilters setup={[{ key: 'date', label: 'Date' }]}/>);
        expect(screen.queryByRole('button', { name: 'Add filter' })).not.toBeInTheDocument();
    });

    it('should disable every chip and Add filter with isDisabled', () => {
        render(<TestFilters isDisabled/>);
        expect(screen.getByRole('button', { name: 'Date' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Add filter' })).toBeDisabled();
    });

    it('should disable the chip of a disabled filter only, and show the icon of a filter in the Add filter menu', async () => {
        const user = userEvent.setup();
        render(
            <Filters
                filters={[
                    { key: 'date', label: 'Date', content: 'x', isDisabled: true },
                    { key: 'path', label: 'Path', content: 'x' },
                    { key: 'user', label: 'User', content: 'x', isAddable: true, iconStart: <svg data-testid="user-icon"/> },
                ]}
            />,
        );
        expect(screen.getByRole('button', { name: 'Date' })).toBeDisabled();
        expect(screen.getByRole('button', { name: 'Path' })).toBeEnabled();

        await user.click(screen.getByRole('button', { name: 'Add filter' }));
        expect(screen.getByTestId('user-icon')).toBeInTheDocument();
    });

    it('should show Clear all only while a filter has a value, then give the focus to Add filter', async () => {
        const user = userEvent.setup();
        render(<TestFilters hasClearAll initialValues={{ date: '2026' }}/>);

        await user.click(screen.getByRole('button', { name: 'Clear all' }));
        expect(screen.getByRole('button', { name: 'Date' })).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: 'Clear all' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveFocus();
    });

    it('should announce that Clear all cleared the filters, until a chip is cleared alone', async () => {
        const user = userEvent.setup();
        render(<TestFilters hasClearAll initialValues={{ date: '2026' }}/>);
        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        await user.click(screen.getByRole('button', { name: 'Clear all' }));
        expect(screen.getByRole('status')).toHaveTextContent('Filters cleared');

        await user.click(screen.getByRole('button', { name: 'Date' }));
        await user.type(screen.getByRole('textbox', { name: 'Date' }), '2027');
        expect(screen.getByRole('status')).toBeEmptyDOMElement();

        await user.click(screen.getByRole('button', { name: 'Clear the Date filter' }));
        expect(screen.getByRole('status')).toBeEmptyDOMElement();
    });

    it('should give the focus to the first chip after Clear all when there is no Add filter', async () => {
        const user = userEvent.setup();
        render(<TestFilters hasClearAll initialValues={{ date: '2026' }} setup={[{ key: 'date', label: 'Date' }]}/>);

        await user.click(screen.getByRole('button', { name: 'Clear all' }));
        expect(screen.getByRole('button', { name: 'Date' })).toHaveFocus();
    });

    it('should take its labels from i18n', () => {
        render(
            <TestFilters
                hasClearAll
                i18n={{ addFilter: 'Ajouter un filtre', clearAll: 'Tout effacer', clearFilter: 'Effacer le filtre {{name}}' }}
                initialValues={{ date: '2026' }}
            />,
        );
        expect(screen.getByRole('button', { name: 'Ajouter un filtre' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Tout effacer' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Effacer le filtre Date' })).toBeInTheDocument();
    });

    it('should give a close to the function form of the content, which gives the focus back to the chip', async () => {
        const user = userEvent.setup();
        render(
            <Filters
                filters={[{
                    key: 'path',
                    label: 'Path',
                    content: ({ close }) => <button type="button" onClick={close}>Pick</button>,
                }]}
            />,
        );

        await user.click(screen.getByRole('button', { name: 'Path' }));
        await user.click(screen.getByRole('button', { name: 'Pick' }));
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Path' })).toHaveFocus();
    });

    it('should give the focus to the chip when the product clears the value after another render', async () => {
        const user = userEvent.setup();
        render(<TestAsyncClear/>);

        await user.click(screen.getByRole('button', { name: 'Clear the Path filter' }));
        await waitFor(() => expect(screen.getByRole('button', { name: 'Path' })).toHaveFocus());
    });

    it('should leave the focus where the user put it while the product has not cleared the value', async () => {
        const user = userEvent.setup();
        render(
            <>
                <Filters filters={[{ key: 'path', label: 'Path', valueLabel: '/sites', content: 'x', onClear: () => undefined }]}/>
                <button type="button">Other</button>
            </>,
        );

        await user.click(screen.getByRole('button', { name: 'Clear the Path filter' }));
        await user.click(screen.getByRole('button', { name: 'Other' }));
        expect(screen.getByRole('button', { name: 'Other' })).toHaveFocus();
    });
});

describe('Filters renders', () => {
    it('should call the onClose of a filter with the reason of each close', async () => {
        const user = userEvent.setup();
        const onDateClose = vi.fn();
        const onUserClose = vi.fn();
        render(
            <Filters
                filters={[
                    { key: 'date', label: 'Date', content: ({ close }) => <button type="button" onClick={close}>Done</button>, onClose: onDateClose },
                    { key: 'user', label: 'User', content: <input aria-label="User"/>, onClose: onUserClose },
                ]}
            />,
        );

        await user.click(screen.getByRole('button', { name: 'Date' }));
        await user.click(screen.getByRole('button', { name: 'Date' }));
        expect(onDateClose).toHaveBeenLastCalledWith('chip');

        await user.click(screen.getByRole('button', { name: 'Date' }));
        await user.click(screen.getByRole('button', { name: 'Done' }));
        expect(onDateClose).toHaveBeenLastCalledWith('content');

        await user.click(screen.getByRole('button', { name: 'Date' }));
        await user.click(screen.getByRole('button', { name: 'User' }));
        expect(onDateClose).toHaveBeenLastCalledWith('outside');
        expect(onDateClose).toHaveBeenCalledTimes(3);
        expect(onUserClose).not.toHaveBeenCalled();
    });

    it('should render once when the value of a filter changes, whatever the number of filters', async () => {
        const user = userEvent.setup();
        const onRender = vi.fn();
        const setup = Array.from({ length: 30 }, (_value, index) => ({ key: `filter${index}`, label: `Filter ${index}` }));
        render(<Profiler id="filters" onRender={onRender}><TestFilters initialValues={{ filter3: 'x' }} setup={setup}/></Profiler>);

        await user.click(screen.getByRole('button', { name: 'Filter 3: x' }));
        await user.click(screen.getByRole('textbox', { name: 'Filter 3' }));
        onRender.mockClear();
        await user.keyboard('a');
        expect(screen.getByRole('button', { name: 'Filter 3: xa' })).toBeInTheDocument();
        expect(onRender).toHaveBeenCalledTimes(1);
    });
});

type TestToggleProps = { initialValue?: boolean; isAddable?: boolean };

// A filter with no popup: the product holds whether it is on
const TestToggle = ({ initialValue = false, isAddable = false }: TestToggleProps) => {
    const [isPng, setIsPng] = useState(initialValue);

    return (
        <Filters
            filters={[
                { key: 'date', label: 'Date', content: <Input aria-label="Date"/> },
                toggleFilter({ key: 'png', label: 'PNG only', isAddable, value: isPng, onChange: setIsPng }),
            ]}
            onClearAll={() => setIsPng(false)}
        />
    );
};

describe('Filters toggle filter', () => {
    it('should show a filter with onToggle as a toggle button with no popup, pressed while it has a value', async () => {
        const user = userEvent.setup();
        render(<TestToggle/>);
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveAttribute('aria-pressed', 'false');
        expect(screen.getByRole('button', { name: 'PNG only' })).not.toHaveAttribute('aria-haspopup');

        await user.click(screen.getByRole('button', { name: 'PNG only' }));
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveAttribute('aria-pressed', 'true');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Clear all' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'PNG only' }));
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveAttribute('aria-pressed', 'false');
    });

    it('should turn on a toggle filter from the Add filter menu with no popup, and give the focus to its chip', async () => {
        const user = userEvent.setup();
        render(<TestToggle isAddable/>);
        expect(screen.queryByRole('button', { name: 'PNG only' })).not.toBeInTheDocument();

        await addFilter(user, 'PNG only');
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveAttribute('aria-pressed', 'true');
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveFocus();
    });

    it('should remove an added toggle filter that turns off, and give the focus to Add filter', async () => {
        const user = userEvent.setup();
        render(<TestToggle isAddable initialValue/>);

        await user.click(screen.getByRole('button', { name: 'PNG only' }));
        expect(screen.queryByRole('button', { name: 'PNG only' })).not.toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Add filter' })).toHaveFocus();
    });

    it('should turn off a toggle filter with its clear button', async () => {
        const user = userEvent.setup();
        render(<TestToggle initialValue/>);

        await user.click(screen.getByRole('button', { name: 'Clear the PNG only filter' }));
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveAttribute('aria-pressed', 'false');
        expect(screen.getByRole('button', { name: 'PNG only' })).toHaveFocus();
    });

    it('should show a filter with hasValue and no valueLabel as a chip with a value', () => {
        render(
            <Filters
                filters={[{ key: 'date', label: 'Date', hasValue: true, content: 'x', onClear: () => undefined }]}
                onClearAll={() => undefined}
            />,
        );
        expect(screen.getByRole('button', { name: 'Date' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Clear the Date filter' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Clear all' })).toBeInTheDocument();
    });
});

const TestFactories = () => {
    const [statuses, setStatuses] = useState<string[]>([]);
    const [path, setPath] = useState('');
    const [size, setSize] = useState('');
    const [date, setDate] = useState('2026-06-19');
    const [period, setPeriod] = useState({ from: '2026-06-19', to: '' });

    return (
        <Filters
            filters={[
                optionsFilter({
                    key: 'status',
                    label: 'Status',
                    options: [{ value: 'new', label: 'New' }, { value: 'modified', label: 'Modified' }],
                    value: statuses,
                    onChange: setStatuses,
                }),
                textFilter({ key: 'path', label: 'Path', value: path, onChange: setPath }),
                numberFilter({ key: 'size', label: 'Size', allowDecimal: true, value: size, onChange: setSize }),
                dateFilter({ key: 'modified', label: 'Modified', locale: 'en-US', value: date, onChange: setDate }),
                dateRangeFilter({ key: 'created', label: 'Created', locale: 'en-US', value: period, onChange: setPeriod }),
            ]}
        />
    );
};

describe('Filters factories', () => {
    it('should build with optionsFilter a filter of checkboxes, which shows the names of the checked options and clears them', async () => {
        const user = userEvent.setup();
        render(<TestFactories/>);

        await user.click(screen.getByRole('button', { name: 'Status' }));
        await user.click(screen.getByRole('checkbox', { name: 'Modified' }));
        await user.click(screen.getByRole('checkbox', { name: 'New' }));
        expect(screen.getByRole('button', { name: 'Status: New, Modified' })).toBeInTheDocument();

        await user.click(screen.getByRole('checkbox', { name: 'New' }));
        expect(screen.getByRole('button', { name: 'Status: Modified' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Clear the Status filter' }));
        expect(screen.getByRole('button', { name: 'Status' })).toBeInTheDocument();
    });

    it('should build with textFilter a filter of a text field named after it, which shows the text and clears it', async () => {
        const user = userEvent.setup();
        render(<TestFactories/>);

        await user.click(screen.getByRole('button', { name: 'Path' }));
        await user.type(screen.getByRole('textbox', { name: 'Path' }), '/sites');
        expect(screen.getByRole('button', { name: 'Path: /sites' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Clear the Path filter' }));
        expect(screen.getByRole('button', { name: 'Path' })).toBeInTheDocument();
    });

    it('should build with numberFilter a filter of a number field named after it, which takes a decimal when allowed, shows the number and clears it', async () => {
        const user = userEvent.setup();
        render(<TestFactories/>);

        await user.click(screen.getByRole('button', { name: 'Size' }));
        await user.type(screen.getByRole('textbox', { name: 'Size' }), '1.5');
        expect(screen.getByRole('button', { name: 'Size: 1.5' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Clear the Size filter' }));
        expect(screen.getByRole('button', { name: 'Size' })).toBeInTheDocument();
    });

    it('should build with dateFilter a filter of a date field, which shows the date in its locale and clears it', async () => {
        const user = userEvent.setup();
        render(<TestFactories/>);
        expect(screen.getByRole('button', { name: 'Modified: 6/19/2026' })).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: 'Clear the Modified filter' }));
        expect(screen.getByRole('button', { name: 'Modified' })).toBeInTheDocument();
    });

    it('should build with dateRangeFilter a filter of two date fields, which shows the only date after the label of its field and clears it', async () => {
        const user = userEvent.setup();
        render(<TestFactories/>);

        await user.click(screen.getByRole('button', { name: 'Created: From 6/19/2026' }));
        expect(screen.getByRole('textbox', { name: 'From' })).toHaveValue('6/19/2026');
        expect(screen.getByRole('textbox', { name: 'To' })).toHaveValue('');

        await user.click(screen.getByRole('button', { name: 'Clear the Created filter' }));
        expect(screen.getByRole('button', { name: 'Created' })).toBeInTheDocument();
    });

    it('should show the two dates of a dateRangeFilter on its chip', () => {
        render(
            <Filters
                filters={[dateRangeFilter({
                    key: 'created',
                    label: 'Created',
                    locale: 'en-US',
                    value: {
                        from: '2026-06-19',
                        to: '2026-06-30',
                    },
                    onChange: vi.fn(),
                })]}
            />,
        );
        expect(screen.getByRole('button', { name: 'Created: 6/19/2026 – 6/30/2026' })).toBeInTheDocument();
    });
});

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Dropdown, DropdownMenu, TreeViewMenu } from './index';
import { Field } from '~/components/Field';
import { dropdownData } from '~/data/dropdownData';
import { dropdownDataGrouped } from '~/data/dropdownDataGrouped';
import { dropdownDataTree } from '~/data/dropdownDataTree';
import { Love } from '~/icons';

describe('Dropdown', () => {
    it('should display', () => {
        render(
            <Dropdown
                data={dropdownData}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown')).toBeInTheDocument();
    });

    it('should display icon', () => {
        render(
            <Dropdown
                data={dropdownData}
                icon={<Love data-testid="dropdown-icon"/>}
                value=""
            />,
        );
        expect(screen.getByTestId('dropdown-icon')).toBeInTheDocument();
    });

    it('should add additional class names', () => {
        const testClassName = 'hello';
        render(
            <Dropdown
                className={testClassName}
                data={dropdownData}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown')).toHaveClass(
            testClassName,
        );
    });

    it('should add additional attributes', () => {
        render(
            <Dropdown
                data={dropdownData}
                data-custom="test"
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown')).toHaveAttribute(
            'data-custom',
            'test',
        );
        expect(screen.getByTestId('moonstone-dropdown')).toHaveAttribute('data-moonstone', 'Dropdown');
    });

    it('should add dropdown-disabled class if the dropdown is disabled', () => {
        render(
            <Dropdown
                isDisabled
                data={dropdownData}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown').firstChild).toHaveClass(
            'moonstone-disabled',
        );
    });

    it('should add dropdown_loading class if the dropdown is loading', () => {
        render(
            <Dropdown
                isLoading
                data={dropdownData}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown').firstChild).toHaveClass(
            'moonstone-dropdown_loading',
        );
    });

    it('should mark a loading dropdown busy and hide its loader from screen readers', () => {
        render(
            <Dropdown
                isLoading
                data={dropdownData}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.getByTestId('moonstone-dropdown').firstChild).toHaveAttribute(
            'aria-busy',
        );
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('should not display the menu dropdown by default', () => {
        render(
            <Dropdown
                data={dropdownDataGrouped}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should display the menu dropdown when I click on the dropdown', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                data={dropdownDataGrouped}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('list')).toBeInTheDocument();
    });

    it('should display the treeview menu dropdown when I click on the dropdown', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                data-testid="moonstone-dropdown"
                treeData={dropdownDataTree}
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('tree')).toBeInTheDocument();
    });

    it('should name the trigger with the aria-label of the consumer', () => {
        render(<Dropdown aria-label="Language" data={dropdownDataGrouped} value="" onChange={() => 'testing'}/>);
        expect(screen.getByRole('listbox')).toHaveAccessibleName('Language');
    });

    it('should name the trigger with the aria-label of the consumer inside a Field', () => {
        render(
            <Field id="language" label="Field label">
                <Dropdown aria-label="Language" data={dropdownDataGrouped} value="" onChange={() => 'testing'}/>
            </Field>,
        );
        expect(screen.getByRole('listbox')).toHaveAccessibleName('Language');
    });

    it('should name the trigger with the aria-label of the consumer followed by the value', () => {
        render(<Dropdown aria-label="Language" data={[{ label: 'French', value: 'fr' }]} value="fr" onChange={() => null}/>);
        expect(screen.getByRole('listbox')).toHaveAccessibleName('Language French');
    });

    it('should name the trigger with the aria-labelledby of the consumer followed by the value', () => {
        render(
            <>
                <span id="language-label">Language</span>
                <Dropdown aria-labelledby="language-label" data={[{ label: 'French', value: 'fr' }]} value="fr" onChange={() => null}/>
            </>,
        );
        expect(screen.getByRole('listbox')).toHaveAccessibleName('Language French');
    });

    it('should name the search input of the menu with i18n.searchLabel', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                hasSearch
                data={dropdownDataGrouped}
                i18n={{ searchLabel: 'Find' }}
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('searchbox')).toHaveAccessibleName('Find');
    });

    it('should name the search input of the tree menu with i18n.searchLabel', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                hasSearch
                i18n={{ searchLabel: 'Find' }}
                treeData={dropdownDataTree}
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('searchbox')).toHaveAccessibleName('Find');
    });

    it('should update searchbar when I click on the dropdown and start typing', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                hasSearch
                data={dropdownDataGrouped}
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        await user.type(screen.getByRole('searchbox'), 'test');
        expect(screen.getByRole('searchbox')).toHaveValue('test');
    });

    it('should show group title where children match the search value', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                hasSearch
                data={dropdownDataGrouped}
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        await user.type(screen.getByRole('searchbox'), '4');
        expect(screen.getByText(/Group Two/)).toBeInTheDocument();
        expect(screen.getByText(/option 4/)).toBeInTheDocument();
        expect(screen.queryByText(/option 3/i)).not.toBeInTheDocument();
    });

    it('should announce the empty search text through a live region', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                hasSearch
                data={dropdownDataGrouped}
                searchEmptyText="Nothing found"
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        await user.type(screen.getByRole('searchbox'), 'no match at all');
        expect(screen.getByRole('status')).toHaveTextContent('Nothing found');
    });

    it('should call onChange when I select a value', async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();
        render(
            <Dropdown
                hasSearch
                data={dropdownDataGrouped}
                label="select something"
                values={['4']}
                onChange={onChange}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        await user.click(screen.getByText(/1/));
        expect(onChange).toHaveBeenCalled();
    });

    it('should close the menu dropdown when I click on an option', async () => {
        const user = userEvent.setup();
        render(
            <Dropdown
                data={dropdownDataGrouped}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );

        await user.click(screen.getByRole('listbox'));
        await user.click(screen.getAllByRole('option')[1]);
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('should display nothing if data is not an array', () => {
        render(
            <Dropdown
                // @ts-expect-error testing invalid data
                data="not an array"
                data-testid="moonstone-dropdown"
                onChange={() => 'testing'}
            />,
        );
        expect(
            screen.queryByTestId('moonstone-dropdown'),
        ).not.toBeInTheDocument();
    });

    it('should add "dropdown-disabled" class if data is empty', () => {
        render(
            <Dropdown
                data={[]}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(
            screen.queryByTestId('moonstone-dropdown').firstChild,
        ).toHaveClass('moonstone-disabled');
    });

    it('should not add "dropdown-disabled" class if data is empty when "isDisabled=false"', () => {
        render(
            <Dropdown
                isDisabled={false}
                data={[]}
                data-testid="moonstone-dropdown"
                value=""
                onChange={() => 'testing'}
            />,
        );
        expect(
            screen.queryByTestId('moonstone-dropdown').firstChild,
        ).not.toHaveClass('moonstone-disabled');
    });

    it('should display the value', () => {
        render(<Dropdown data={dropdownData} value={dropdownData[3].value}/>);
        expect(
            screen.getByText(dropdownData[3].label),
        ).toBeInTheDocument();
    });

    it('should display the images as small', async () => {
        const user = userEvent.setup();

        render(<Dropdown data={dropdownData} imageSize="small" value=""/>);
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('list')).toHaveStyle('max-width: 264px');
    });

    it('should display the images as big', async () => {
        const user = userEvent.setup();

        render(<Dropdown data={dropdownData} imageSize="big" value=""/>);
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('list')).toHaveStyle('max-width: 400px');
    });

    it('should display tags for multiple values', () => {
        render(<Dropdown data={dropdownData} values={[dropdownData[3].value]}/>);
        expect(screen.getByText(dropdownData[3].label)).toBeInTheDocument();
    });

    it('should show checkboxes for multiple select', async () => {
        const user = userEvent.setup();
        render(<Dropdown data={dropdownData} values={['4']}/>);

        await user.click(screen.getByRole('listbox'));
        expect(screen.queryAllByRole('checkbox')).not.toHaveLength(0);
    });

    it('should display the reset button', () => {
        const onClear = vi.fn();
        render(
            <Dropdown data={dropdownData} values={['4']} onClear={onClear}/>,
        );
        expect(screen.getByRole('button', { name: /reset/i })).toHaveAttribute(
            'aria-label',
            'Reset',
        );
    });

    it('should let the consumer translate the reset button name', () => {
        render(
            <Dropdown data={dropdownData} i18n={{ clearButton: 'Effacer' }} values={['4']} onClear={vi.fn()}/>,
        );
        expect(screen.getByRole('button', { name: 'Effacer' })).toBeInTheDocument();
    });

    it('should call onClear when the reset button is clicked', async () => {
        const user = userEvent.setup();
        const onClear = vi.fn();
        render(
            <Dropdown data={dropdownData} values={['4']} onClear={onClear}/>,
        );
        await user.click(screen.getByRole('button', { name: /reset/i }));
        expect(onClear).toHaveBeenCalled();
    });

    it('should show search input when autoSearch is enabled (hasSearch=undefined) and exceeds limit', async () => {
        const user = userEvent.setup();
        const dData = dropdownData;

        render(<Dropdown data={dData} data-testid="moonstone-dropdown" value=""/>);

        expect(dropdownData.length).toBeGreaterThan(7); // Triggers auto-adding search input
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('search')).toBeInTheDocument();
    });

    it('should not show search input when autoSearch is enabled (hasSearch=undefined) and does not exceed limit', async () => {
        const user = userEvent.setup();
        const dData = dropdownData.slice(0, 7);

        render(<Dropdown data={dData} data-testid="moonstone-dropdown" value=""/>);

        expect(dData.length).toBeLessThanOrEqual(7); // Does not trigger auto-adding search input
        await user.click(screen.getByRole('listbox'));
        expect(screen.queryByRole('search')).not.toBeInTheDocument();
    });

    it('should show search input when autoSearch is enabled (hasSearch=undefined) and exceeds specified limit', async () => {
        const user = userEvent.setup();
        const limit = 4;
        const dData = dropdownData.slice(0, limit + 1);

        render(
            <Dropdown
                autoAddSearchLimit={limit}
                data={dData}
                data-testid="moonstone-dropdown"
                value=""
            />,
        );

        expect(dropdownData.length).toBeGreaterThan(limit); // Triggers auto-adding search input
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('search')).toBeInTheDocument();
    });

    it('should show search input when hasSearch is enabled', async () => {
        const user = userEvent.setup();
        const dData = dropdownData.slice(0, 3);

        render(
            <Dropdown hasSearch data={dData} data-testid="moonstone-dropdown" value=""/>,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('search')).toBeInTheDocument();
    });

    it('should not show search input when hasSearch is disabled', async () => {
        const user = userEvent.setup();
        const dData = dropdownData;

        render(
            <Dropdown
                hasSearch={false}
                data={dData}
                data-testid="moonstone-dropdown"
                value=""
            />,
        );

        await user.click(screen.getByRole('listbox'));
        expect(screen.queryByRole('search')).not.toBeInTheDocument();
    });

    it('should show auto-add search for grouped data', async () => {
        const user = userEvent.setup();
        const dData = dropdownDataGrouped;

        render(
            <Dropdown
                autoAddSearchLimit={3}
                data={dData}
                data-testid="moonstone-dropdown"
                value=""
            />,
        );
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('search')).toBeInTheDocument();
    });

    it('should not link the search box of a tree to a Field around it', async () => {
        const user = userEvent.setup();
        render(
            <Field helper="Help" id="page" label="Page">
                <Dropdown hasSearch treeData={dropdownDataTree} value="" onChange={() => null}/>
            </Field>,
        );
        await user.click(screen.getByRole('listbox'));
        expect(screen.getByRole('searchbox')).not.toHaveAttribute('aria-describedby');
    });

    it('should not call onBlur when no onFocus was delivered', async () => {
        const user = userEvent.setup();
        const onBlur = vi.fn();
        render(<><Dropdown data={dropdownData} value="" onBlur={onBlur}/><button type="button">after</button></>);

        await user.tab();
        await user.tab();

        expect(screen.getByRole('button', { name: 'after' })).toHaveFocus();
        expect(onBlur).not.toHaveBeenCalled();
    });

    it('should call onFocus once and onBlur once across a round trip through the menu', async () => {
        const user = userEvent.setup();
        const onFocus = vi.fn();
        const onBlur = vi.fn();
        render(<><Dropdown data={dropdownData} value="" onBlur={onBlur} onFocus={onFocus}/><button type="button">after</button></>);
        const trigger = screen.getByRole('listbox');

        await user.click(trigger);
        expect(screen.getByRole('list')).toBeInTheDocument();
        expect(trigger).not.toHaveFocus();
        await user.keyboard('{Escape}');
        expect(trigger).toHaveFocus();
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
        await user.tab();

        expect(onFocus).toHaveBeenCalledTimes(1);
        expect(onBlur).toHaveBeenCalledTimes(1);
    });
});

describe('DropdownMenu', () => {
    it('should not display if there is no data', () => {
        render(
            // @ts-expect-error testing empty data
            <DropdownMenu
                isDisplayed
                data={[]}
                data-testid="moonstone-dropdownMenu"
            />,
        );
        expect(
            screen.queryByTestId('moonstone-dropdownMenu'),
        ).not.toBeInTheDocument();
    });

    it('should name its menu Menu', () => {
        render(<DropdownMenu isDisplayed data={[{ label: 'Option 1', value: '1' }]} handleKeyPress={vi.fn()} handleSelect={vi.fn()}/>);
        expect(screen.getByRole('list')).toHaveAttribute('data-moonstone', 'Menu');
    });
});

const TreeViewMenuSizes = ['minWidth', 'maxWidth', 'maxHeight'];

describe('TreeViewMenu', () => {
    const handleSelect = vi.fn();
    const onClose = vi.fn();

    it('should display', () => {
        render(<TreeViewMenu isDisplayed handleSelect={handleSelect} treeData={dropdownDataTree} onClose={onClose}/>);
        expect(screen.getByRole('list')).toBeInTheDocument();
        expect(screen.getByRole('list')).toHaveAttribute('data-moonstone', 'TreeViewMenu');
    });

    it('should have a selected value', () => {
        render(
            <TreeViewMenu
                isDisplayed
                handleSelect={handleSelect}
                treeData={dropdownDataTree}
                value="a2"
                onClose={onClose}
            />,
        );
        expect(
            screen.getByRole('treeitem', { name: 'A-2 level1' }),
        ).toHaveAttribute('aria-selected', 'true');
    });

    it('should have selected values', () => {
        render(
            <TreeViewMenu
                isDisplayed
                handleSelect={handleSelect}
                treeData={dropdownDataTree}
                values={['a2', 'a1']}
                onClose={onClose}
            />,
        );
        expect(
            screen.getByRole('treeitem', { name: 'A-2 level1' }),
        ).toHaveAttribute('aria-selected', 'true');
        expect(
            screen.getByRole('treeitem', { name: 'A-1 level1' }),
        ).toHaveAttribute('aria-selected', 'true');
    });

    it('should have working search bar', async () => {
        const user = userEvent.setup();
        render(<TreeViewMenu hasSearch isDisplayed handleSelect={handleSelect} treeData={dropdownDataTree}/>);
        await user.type(screen.getByRole('searchbox'), 'test');
        expect(screen.getByRole('searchbox')).toHaveValue('test');
    });

    test.each(TreeViewMenuSizes)('should have the right size', (size) => {
        const props = { [size]: '50px' };
        render(
            <TreeViewMenu
                isDisplayed
                handleSelect={handleSelect}
                treeData={dropdownDataTree}
                onClose={onClose}
                {...props}
            />,
        );
        expect(screen.getByRole('list')).toHaveStyle(props);
    });
});

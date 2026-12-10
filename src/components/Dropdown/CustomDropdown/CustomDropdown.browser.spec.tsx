import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { CustomDropdown, MenuItem } from '~/components';

// Storybook and the global bundle load the reset, which makes every box border-box
import '~/globals/reset.scss';

const renderCustomDropdown = () => {
    const onFirst = vi.fn();
    render(
        <>
            <button type="button">before</button>
            <CustomDropdown label="Actions">
                <MenuItem label="First" onClick={onFirst}/>
                <MenuItem label="Second"/>
                <MenuItem label="Last"/>
            </CustomDropdown>
            <button type="button">after</button>
        </>,
    );
    return { onFirst, trigger: screen.getByRole('button', { name: 'Actions' }) };
};

const getItem = (label: string) => screen.getByText(label).closest('li');

const openWithEnter = async (trigger: HTMLElement) => {
    trigger.focus();
    await userEvent.keyboard('{Enter}');
    await screen.findByRole('list');
};

describe('CustomDropdown', () => {
    it('keeps a child that takes the height cap of the menu in view without scrolling the menu', async () => {
        render(
            <CustomDropdown label="Columns">
                <div style={{ display: 'flex', flexDirection: 'column', maxHeight: 'inherit' }}>
                    <div style={{ minHeight: 0, overflowY: 'auto' }}>
                        {Array.from({ length: 30 }, (_, index) => <p key={index}>Column {index}</p>)}
                    </div>
                    <button type="button">Reset</button>
                </div>
            </CustomDropdown>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Columns' }));
        const menu = await screen.findByRole('list');
        expect(menu.scrollHeight).toBe(menu.clientHeight);
    });
});

describe('CustomDropdown keyboard', () => {
    it.fails('exposes each item as a menuitem', async () => {
        const { trigger } = renderCustomDropdown();
        await openWithEnter(trigger);
        expect(screen.getByRole('menuitem', { name: 'First' })).toBeVisible();
    });

    it('reaches the trigger with Tab', async () => {
        const { trigger } = renderCustomDropdown();
        screen.getByRole('button', { name: 'before' }).focus();
        await userEvent.keyboard('{Tab}');
        expect(trigger).toHaveFocus();
    });

    it('should call the onClick of the consumer and still open the menu', async () => {
        const onClick = vi.fn();
        render(
            <CustomDropdown label="Actions" onClick={onClick}>
                <MenuItem label="First"/>
            </CustomDropdown>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Actions' }));
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(await screen.findByRole('list')).toBeInTheDocument();
    });

    it('should keep the menu closed with Enter when the onClick of the consumer calls preventDefault', async () => {
        render(
            <CustomDropdown label="Actions" onClick={e => e.preventDefault()}>
                <MenuItem label="First"/>
            </CustomDropdown>,
        );
        screen.getByRole('button', { name: 'Actions' }).focus();
        await userEvent.keyboard('{Enter}');
        expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('opens with Enter', async () => {
        const { trigger } = renderCustomDropdown();
        trigger.focus();
        await userEvent.keyboard('{Enter}');
        expect(await screen.findByRole('list')).toBeInTheDocument();
    });

    it('opens with Space', async () => {
        const { trigger } = renderCustomDropdown();
        trigger.focus();
        await userEvent.keyboard(' ');
        expect(await screen.findByRole('list')).toBeInTheDocument();
    });

    it('opens with ArrowDown', async () => {
        const { trigger } = renderCustomDropdown();
        trigger.focus();
        await userEvent.keyboard('{ArrowDown}');
        expect(await screen.findByRole('list')).toBeInTheDocument();
    });

    it('moves focus to the first item when opened with the keyboard', async () => {
        const { trigger } = renderCustomDropdown();
        await openWithEnter(trigger);
        expect(getItem('First')).toHaveFocus();
    });

    it('moves focus between items with ArrowDown and ArrowUp', async () => {
        const { trigger } = renderCustomDropdown();
        await openWithEnter(trigger);
        getItem('First').focus();
        await userEvent.keyboard('{ArrowDown}');
        expect(getItem('Second')).toHaveFocus();
        await userEvent.keyboard('{ArrowUp}');
        expect(getItem('First')).toHaveFocus();
    });

    it('activates the focused item with Enter', async () => {
        const { trigger, onFirst } = renderCustomDropdown();
        await openWithEnter(trigger);
        getItem('First').focus();
        await userEvent.keyboard('{Enter}');
        expect(onFirst).toHaveBeenCalledTimes(1);
    });

    it('closes with Escape and returns focus to the trigger', async () => {
        const { trigger } = renderCustomDropdown();
        await openWithEnter(trigger);
        getItem('First').focus();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('list')).not.toBeInTheDocument());
        expect(trigger).toHaveFocus();
    });

    it.fails('closes when focus leaves the items with Tab', async () => {
        const { trigger } = renderCustomDropdown();
        await openWithEnter(trigger);
        getItem('Last').focus();
        await userEvent.keyboard('{Tab}');
        await waitFor(() => expect(screen.queryByRole('list')).not.toBeInTheDocument());
    });
});

import { render, screen } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { ButtonGroup } from './index';
import { Button } from '~/components/Button';
import { ChevronDown } from '~/icons';

const renderGroup = () => {
    const onOne = vi.fn();
    const onTwo = vi.fn();
    const onThree = vi.fn();
    render(
        <>
            <button type="button">before</button>
            <ButtonGroup>
                <Button label="one" onClick={onOne}/>
                <Button label="two" onClick={onTwo}/>
                <Button label="three" onClick={onThree}/>
            </ButtonGroup>
        </>,
    );
    return { onOne, onTwo, onThree };
};

describe('ButtonGroup keyboard', () => {
    it('reaches every button of the group in order with Tab', async () => {
        renderGroup();
        screen.getByRole('button', { name: 'before' }).focus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'one' })).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'two' })).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(screen.getByRole('button', { name: 'three' })).toHaveFocus();
    });

    it('activates only the focused button with Enter', async () => {
        const { onOne, onTwo, onThree } = renderGroup();
        screen.getByRole('button', { name: 'two' }).focus();
        await userEvent.keyboard('{Enter}');
        expect(onTwo).toHaveBeenCalledTimes(1);
        expect(onOne).not.toHaveBeenCalled();
        expect(onThree).not.toHaveBeenCalled();
    });

    it('activates the focused button with Space', async () => {
        const { onThree } = renderGroup();
        screen.getByRole('button', { name: 'three' }).focus();
        await userEvent.keyboard(' ');
        expect(onThree).toHaveBeenCalledTimes(1);
    });
});

describe('ButtonGroup pointer', () => {
    it('activates a small icon-only button with a click 1px inside its 24px target', async () => {
        const onMore = vi.fn();
        render(
            <div style={{ padding: 8 }}>
                <ButtonGroup size="small">
                    <Button label="Publish"/>
                    <Button aria-label="Show more options" icon={<ChevronDown/>} onClick={onMore}/>
                </ButtonGroup>
            </div>,
        );
        const button = screen.getByRole('button', { name: 'Show more options' });
        const { width, height } = button.getBoundingClientRect();
        expect(width).toBeGreaterThanOrEqual(24);
        await userEvent.click(button, { position: { x: ((width - 24) / 2) + 1, y: ((height - 24) / 2) + 1 }, force: true });
        expect(onMore).toHaveBeenCalledTimes(1);
    });
});

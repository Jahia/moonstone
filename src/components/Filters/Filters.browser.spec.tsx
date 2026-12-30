import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';

import { Filters } from './index';
import { filtersData, filtersDataGrouped } from '~/data';

const button = (name: string) => screen.getByRole('button', { name });

describe('Filters keyboard', () => {
    it('is one Tab stop, and the arrow keys, Home and End move between its controls', async () => {
        render(
            <>
                <button type="button">before</button>
                <Filters defaultValues={{ status: ['published'] }} filters={filtersData}/>
                <button type="button">after</button>
            </>,
        );
        button('before').focus();
        await userEvent.keyboard('{Tab}');
        expect(button('Status: published')).toHaveFocus();
        await userEvent.keyboard('{ArrowRight}');
        expect(button('Clear the Status filter')).toHaveFocus();
        await userEvent.keyboard('{End}');
        expect(button('Clear all')).toHaveFocus();
        await userEvent.keyboard('{Home}');
        expect(button('Status: published')).toHaveFocus();
        await userEvent.keyboard('{Tab}');
        expect(button('after')).toHaveFocus();
    });

    it('applies with Enter, drops the choice with Escape, and returns the focus to the chip', async () => {
        render(<Filters filters={filtersData}/>);
        await userEvent.click(button('Author'));
        await waitFor(() => expect(screen.getByRole('textbox')).toHaveFocus());
        await userEvent.keyboard('Anna');
        await userEvent.keyboard('{Enter}');
        await waitFor(() => expect(button('Author: Anna')).toHaveFocus());
        await userEvent.keyboard('{Enter}');
        await waitFor(() => expect(screen.getByRole('textbox')).toHaveFocus());
        await userEvent.keyboard('Paul');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(button('Author: Anna')).toHaveFocus());
        expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('gives the focus to Add filter when a chip leaves', async () => {
        render(<Filters {...filtersDataGrouped} defaultValues={{ author: 'Anna' }}/>);
        await userEvent.click(button('Clear the Author filter'));
        expect(button('Add filter')).toHaveFocus();
        await userEvent.keyboard('{Enter}');
        await userEvent.click(screen.getByText('Author'));
        await waitFor(() => expect(screen.getByRole('textbox')).toHaveFocus());
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(button('Add filter')).toHaveFocus());
    });
});

describe('Filters', () => {
    it('shows the text of a chip in a tooltip, except while its popup is open', async () => {
        render(<Filters filters={filtersData}/>);
        await userEvent.hover(button('Author'));
        expect(await screen.findByRole('tooltip')).toHaveTextContent('Author');
        await userEvent.click(button('Author'));
        await screen.findByRole('dialog');
        await userEvent.hover(button('Status'));
        await screen.findByRole('tooltip');
        await userEvent.hover(button('Author'));
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });
});

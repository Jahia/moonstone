import { render, screen } from '@testing-library/react';

import { Popover } from './index';

describe('Popover', () => {
    it('should be a non-modal dialog named by its title', () => {
        render(<Popover anchorEl={document.body} title="Columns" onClose={vi.fn()}>Content</Popover>);
        const dialog = screen.getByRole('dialog', { name: 'Columns' });
        expect(dialog).toHaveTextContent('Content');
        expect(dialog).not.toHaveAttribute('aria-modal');
    });
});

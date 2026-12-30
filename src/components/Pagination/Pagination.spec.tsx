import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Pagination } from './index';

describe('Pagination', () => {
    const defaultProps = {
        totalOfItems: 100,
        currentPage: 1,
        itemsPerPage: 10,
        itemsPerPageOptions: [5, 10, 25],
        onPageChange: vi.fn(),
        onItemsPerPageChange: vi.fn(),
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('should render', () => {
        render(<Pagination data-moonstone="Foo" {...defaultProps} data-testid="moonstone-pagination"/>);
        expect(screen.getByTestId('moonstone-pagination')).toBeInTheDocument();
        expect(screen.getByTestId('moonstone-pagination')).toHaveAttribute('data-moonstone', 'Pagination');
    });

    it('should display additional className', () => {
        render(
            <Pagination
                {...defaultProps}
                className="test-className"
                data-testid="moonstone-pagination"
            />,
        );
        expect(screen.getByTestId('moonstone-pagination')).toHaveClass(
            'test-className',
        );
    });

    it('should display the correct range info', () => {
        render(<Pagination {...defaultProps}/>);
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-10 of 100');
    });

    it('should display correct range info on different pages', () => {
        render(<Pagination {...defaultProps} currentPage={2}/>);
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('11-20 of 100');
    });

    it('should display correct range info on last page with partial items', () => {
        render(<Pagination {...defaultProps} currentPage={10} totalOfItems={95}/>);
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('91-95 of 95');
    });

    it('should have first and previous buttons disabled on first page', () => {
        render(<Pagination {...defaultProps} currentPage={1}/>);
        expect(screen.getByTestId('pagination-button-first-page')).toBeDisabled();
        expect(screen.getByTestId('pagination-button-previous-page')).toBeDisabled();
    });

    it('should have next and last buttons disabled on last page', () => {
        render(<Pagination {...defaultProps} currentPage={10}/>);
        expect(screen.getByTestId('pagination-button-next-page')).toBeDisabled();
        expect(screen.getByTestId('pagination-button-last-page')).toBeDisabled();
    });

    it('should have all navigation buttons enabled on middle page', () => {
        render(<Pagination {...defaultProps} currentPage={5}/>);
        expect(screen.getByTestId('pagination-button-first-page')).not.toBeDisabled();
        expect(screen.getByTestId('pagination-button-previous-page')).not.toBeDisabled();
        expect(screen.getByTestId('pagination-button-next-page')).not.toBeDisabled();
        expect(screen.getByTestId('pagination-button-last-page')).not.toBeDisabled();
    });

    it('should call onPageChange with 1 when first page button is clicked', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();

        render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange}/>);
        await user.click(screen.getByTestId('pagination-button-first-page'));

        expect(onPageChange).toHaveBeenCalledWith(1);
    });

    it('should call onPageChange with previous page when previous button is clicked', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();

        render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange}/>);
        await user.click(screen.getByTestId('pagination-button-previous-page'));

        expect(onPageChange).toHaveBeenCalledWith(4);
    });

    it('should call onPageChange with next page when next button is clicked', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();

        render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange}/>);
        await user.click(screen.getByTestId('pagination-button-next-page'));

        expect(onPageChange).toHaveBeenCalledWith(6);
    });

    it('should call onPageChange with last page when last page button is clicked', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();

        render(<Pagination {...defaultProps} currentPage={5} onPageChange={onPageChange}/>);
        await user.click(screen.getByTestId('pagination-button-last-page'));

        expect(onPageChange).toHaveBeenCalledWith(10);
    });

    it('should throw error when currentPage is less than 1', () => {
        expect(() => render(<Pagination {...defaultProps} currentPage={0}/>))
            .toThrow('currentPage must always be >= 1');
    });

    it('should throw error when itemsPerPage is not in itemsPerPageOptions', () => {
        expect(() => render(<Pagination {...defaultProps} itemsPerPage={15}/>))
            .toThrow('itemsPerPage must exist in itemsPerPageOptions');
    });

    it('should use custom labels', () => {
        render(
            <Pagination
                {...defaultProps}
                label={{ itemsPerPage: 'Rows', of: 'out of' }}
            />,
        );
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-10 out of 100');
        expect(screen.getByText('Rows')).toBeInTheDocument();
    });

    it('should name the navigation buttons', () => {
        render(<Pagination {...defaultProps}/>);
        expect(screen.getByRole('button', { name: 'First page' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Previous page' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Next page' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Last page' })).toBeInTheDocument();
    });

    it('should let the consumer translate the navigation button names', () => {
        render(
            <Pagination
                {...defaultProps}
                i18n={{ itemsPerPage: 'Éléments', of: 'sur', firstPage: 'Première page', previousPage: 'Page précédente', nextPage: 'Page suivante', lastPage: 'Dernière page' }}
            />,
        );
        expect(screen.getByRole('button', { name: 'Première page' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Page précédente' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Page suivante' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Dernière page' })).toBeInTheDocument();
    });

    it('should keep the default labels the consumer does not translate', () => {
        render(<Pagination {...defaultProps} i18n={{ firstPage: 'Première page' }}/>);
        expect(screen.getByRole('button', { name: 'Première page' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Last page' })).toBeInTheDocument();
        expect(screen.getByText('Items')).toBeInTheDocument();
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-10 of 100');
    });

    it('should render the items per page dropdown', () => {
        render(<Pagination {...defaultProps}/>);
        expect(screen.getByTestId('pagination-dropdown-items-per-page')).toBeInTheDocument();
    });

    it('should calculate lastPage correctly with different itemsPerPage', () => {
        render(<Pagination {...defaultProps} currentPage={4} itemsPerPage={25}/>);
        // With 100 items and 25 per page, last page is 4
        expect(screen.getByTestId('pagination-button-next-page')).toBeDisabled();
        expect(screen.getByTestId('pagination-button-last-page')).toBeDisabled();
    });

    it('should show correct range when totalOfItems is less than itemsPerPage', () => {
        render(<Pagination {...defaultProps} itemsPerPage={10} totalOfItems={3}/>);
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-3 of 3');
    });
});

describe('Pagination without currentPage', () => {
    it('should hold the page itself, from defaultCurrentPage', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();
        render(<Pagination defaultCurrentPage={2} itemsPerPageOptions={[5, 10, 25]} totalOfItems={100} onPageChange={onPageChange}/>);

        await user.click(screen.getByTestId('pagination-button-next-page'));

        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('11-15 of 100');
        expect(onPageChange).toHaveBeenCalledWith(3);
    });

    it('should go back to the first page when the items per page change', async () => {
        const user = userEvent.setup();
        const onPageChange = vi.fn();
        const onItemsPerPageChange = vi.fn();
        render(
            <Pagination
                defaultCurrentPage={3}
                defaultItemsPerPage={10}
                itemsPerPageOptions={[5, 10, 25]}
                totalOfItems={100}
                onItemsPerPageChange={onItemsPerPageChange}
                onPageChange={onPageChange}
            />,
        );
        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('21-30 of 100');

        await user.click(screen.getByRole('listbox'));
        await user.click(await screen.findByRole('option', { name: '25' }));

        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-25 of 100');
        expect(onItemsPerPageChange).toHaveBeenCalledWith(25);
        expect(onPageChange).toHaveBeenCalledWith(1);
    });

    it('should keep the page in range when totalOfItems shrinks', () => {
        const { rerender } = render(<Pagination defaultCurrentPage={5} totalOfItems={120}/>);

        rerender(<Pagination defaultCurrentPage={5} totalOfItems={10}/>);

        expect(screen.getByTestId('pagination-total-items')).toHaveTextContent('1-10 of 10');
        expect(screen.getByTestId('pagination-button-next-page')).toBeDisabled();
    });
});

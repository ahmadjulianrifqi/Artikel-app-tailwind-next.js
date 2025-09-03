import { Pagination, PaginationContent, PaginationItem, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { PaginationMeta } from '../app/types';

interface PaginationControlsProps {
  meta: PaginationMeta;
  onPageChange: (page: number) => void;
}

const PaginationControls: React.FC<PaginationControlsProps> = ({ meta, onPageChange }) => {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={() => meta.currentPage > 1 && onPageChange(meta.currentPage - 1)}
            className={meta.currentPage === 1 ? 'opacity-50 pointer-events-none' : ''}
          >
            Prev
          </PaginationPrevious>
        </PaginationItem>

        {/* Tambah item halaman jika mau, misal: */}
        {[...Array(meta.totalPages)].map((_, idx) => {
          const page = idx + 1;
          return (
            <PaginationItem key={page} onClick={() => onPageChange(page)}>
              {page}
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            onClick={() => meta.currentPage < meta.totalPages && onPageChange(meta.currentPage + 1)}
            className={meta.currentPage === meta.totalPages ? 'opacity-50 pointer-events-none' : ''}
          >
            Next
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export default PaginationControls;

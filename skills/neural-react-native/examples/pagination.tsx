import type { ComponentProps } from 'react';
import { NeuPagination } from '@neural-ui/react-native/pagination';

export function PaginationExample({ onPageChange }: Pick<ComponentProps<typeof NeuPagination>, 'onPageChange'>) {
  return (
    <NeuPagination total={80} onPageChange={onPageChange} />
  );
}

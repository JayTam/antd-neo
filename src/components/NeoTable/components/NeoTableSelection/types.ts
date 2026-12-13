import type { NeoTableProps } from '../../types';
import type useTableSelection from './useTableSelection';

export type NeoTableSelectionProps<P, R, D> = ReturnType<typeof useTableSelection<P, R, D>> & {
  tableProps: NeoTableProps<P, R, D>;
};

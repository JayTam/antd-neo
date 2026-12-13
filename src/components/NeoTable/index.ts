import Table from './components/NeoTableWrapper';
import useEditableRow from './hooks/useEditableRow';
import type { NeoTableColumnStateType } from './types';

type CompoundedComponent = typeof Table & {
  useEditableRow: typeof useEditableRow;
};

const NeoTable = Table as CompoundedComponent;

NeoTable.useEditableRow = useEditableRow;

export type {
  NeoTableActionType,
  NeoTableColumns,
  NeoTableColumnType,
  NeoTableEditableActionType,
  NeoTableEditableType,
  NeoTableProps,
  NeoTableSearchType,
  NeoTableToolbarType,
} from './types';
export type { NeoTableColumnStateType };

export default NeoTable;

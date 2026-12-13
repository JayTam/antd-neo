import type { ColumnStateListType, NeoTableColumnsWithKey } from '../../types';

export type ColumnSortProps = {
  columns?: NeoTableColumnsWithKey;
  columnState: ColumnStateListType;
  setColumnState: React.Dispatch<React.SetStateAction<ColumnStateListType>>;
  columnFixed?: boolean;
};

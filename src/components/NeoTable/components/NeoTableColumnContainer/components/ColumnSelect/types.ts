import type { ColumnStateListType, NeoTableColumnsWithKey } from '../../types';

export type ColumnSelectProps = {
  columns?: NeoTableColumnsWithKey;
  columnState: ColumnStateListType;
  setColumnState: React.Dispatch<React.SetStateAction<ColumnStateListType>>;
};

import type { NeoFormColumns, NeoFormProps } from 'antd-neo';
import type { NeoTableSearchType } from '../../../../NeoTable/types';

export type SelectQueryProps<P, R, D> = {
  columns?: NeoFormColumns<D>;
  /** 是否检验表单 */
  isValidateForm?: boolean;
  onSearch?: () => void;
  loading?: boolean;
  searchConfig?: NeoTableSearchType<P, R, D>;
  mountInitialValues?: NeoFormProps<P, R, D>['initialValues'];
};

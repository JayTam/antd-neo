import type { NeoFormProps } from 'antd-neo';
import type { NeoTableSearchType } from 'antd-neo/components/NeoTable/types';

export type NeoAdvanceFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  submitLoading?: boolean;
  searchConfig?: NeoTableSearchType<P, R, D>;
  mountInitialValues?: Record<string, any>;
  onSubmit?: () => void;
  /** 折叠高级筛选 */
  onCollapsed?: () => void;
};

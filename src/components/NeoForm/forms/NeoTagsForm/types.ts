import type { NeoTableSearchType } from 'antd-neo/components/NeoTable/types';
import type { NeoFormProps } from '../../types';

export type NeoTagsFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  searchConfig?: NeoTableSearchType<P, R, D>;
  /** 表格当前查询值 */
  query?: Record<string, any>;
  onClear?: () => void;
  /** 点击TagForm的关闭按钮时需要展示保存重置按钮*/
  onDelete?: () => void;
};

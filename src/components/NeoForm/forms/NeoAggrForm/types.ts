import type { NeoTableSearchType } from 'antd-neo/components/NeoTable/types';
import type { NeoFormProps } from '../../types';

export type NeoAggrFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  searchConfig?: NeoTableSearchType<P, R, D>;
  isShowValueInField?: boolean;
};

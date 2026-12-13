import type { FormInstance } from 'antd';
import type { NeoFormColumnType } from '../../../index';
import type { NeoTableColumnType } from 'antd-neo/components/NeoTable';

export type NeoAggrFieldProps = NeoFormColumnType &
  Pick<NeoTableColumnType, 'splitFilterTags'> & {
    id?: string;
    form?: FormInstance;
    isShowValueInField?: boolean;
    actionRef?: React.Ref<NeoAggrFieldActionType>;
  };

export type NeoAggrFieldActionType = { search: () => void };

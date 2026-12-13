import type { NeoFiledRequestFieldPropsType } from 'antd-neo/hooks/useFieldRequest/types';
import type { TreeSelectProps as AntTreeSelectProps, RefSelectProps } from 'antd';
import type { Ref } from 'react';
import type { NeoFieldBasePropsWithRequest } from '../../components/NeoField/types';

export type TreeSelectProps = AntTreeSelectProps &
  NeoFiledRequestFieldPropsType & {
    initialLoading?: boolean;
  };

export type NeoTreeSelectProps = NeoFieldBasePropsWithRequest<TreeSelectProps>;

export type NeoTreeSelectRef = Ref<RefSelectProps>;

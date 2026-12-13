import { useFieldModeContext } from 'antd-neo/components/NeoForm/contexts/mode';

import { forwardRef } from 'react';
import useFieldRequest from '../../hooks/useFieldRequest';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import { TagsReadSkeleton, DefaultReadSkeleton } from '../NeoSelect/skeletons';
import './index.less';
import type { NeoCascaderComponentType, NeoCascaderProps, NeoCascaderRef } from './types';
import EditCascader from './components/EditCascader';

/**
 * 级联选择器
 */
const NeoCascader = forwardRef((props: NeoCascaderProps<any>, ref: NeoCascaderRef) => {
  const { initialLoading, loading, getLabel, fieldProps, refreshOptions } = useFieldRequest(props);
  const { mode, enumLoadingType } = useFieldModeContext(props);

  const cascaderProps = { ref, loading, initialLoading, ...fieldProps };

  const editDom = <EditCascader {...cascaderProps} onRefreshOptions={refreshOptions} />;

  const readDom = fieldProps?.multiple ? getLabel() : getLabel(' / ');

  const dom = useModeRender(props, editDom, readDom);

  if (mode === 'read' && loading) {
    if (enumLoadingType === 'tags') {
      return <TagsReadSkeleton />;
    }
    return <DefaultReadSkeleton />;
  }

  return dom;
}) as unknown as NeoCascaderComponentType;

export default enhanceField(NeoCascader);

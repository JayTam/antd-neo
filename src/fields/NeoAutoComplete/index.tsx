import { AutoComplete } from 'antd';
import { forwardRef } from 'react';
import useFieldRequest from '../../hooks/useFieldRequest';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import type { NeoAutoCompleteProps, NeoAutoCompleteRef } from './types';
import { DefaultReadSkeleton, TagsReadSkeleton } from '../NeoSelect/skeletons';
import { useFieldModeContext } from 'antd-neo/components/NeoForm/contexts/mode';

const NeoAutoComplete = forwardRef((props: NeoAutoCompleteProps, ref: NeoAutoCompleteRef) => {
  const { fieldProps, label, loading } = useFieldRequest(props, { defaultAutoSelect: false });
  const { mode, enumLoadingType } = useFieldModeContext(props);

  const editDom = <AutoComplete ref={ref} allowClear showSearch {...fieldProps} />;

  const readDom = label;

  const dom = useModeRender(props, editDom, readDom);

  if (mode === 'read' && loading) {
    if (enumLoadingType === 'tags') {
      return <TagsReadSkeleton />;
    }
    return <DefaultReadSkeleton />;
  }

  return dom;
});

export default enhanceField(NeoAutoComplete);

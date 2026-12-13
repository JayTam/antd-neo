import { Input } from 'antd';
import { forwardRef, type ReactNode } from 'react';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import './index.less';
import type { NeoInputSearchProps, NeoInputSearchRef } from './types';

const NeoInputSearch = forwardRef((props: NeoInputSearchProps, ref: NeoInputSearchRef) => {
  const { fieldProps } = props;

  const editDom = (
    <Input.Search ref={ref} allowClear {...fieldProps} className="neo-field-search" />
  );

  const readDom = fieldProps?.value as ReactNode;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoInputSearch);

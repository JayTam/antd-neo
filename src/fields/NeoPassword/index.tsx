import { Input } from 'antd';
import { forwardRef, type ReactNode } from 'react';

import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import type { NeoPasswordProps, NeoPasswordRef } from './types';

const NeoFieldPassword = forwardRef((props: NeoPasswordProps, ref: NeoPasswordRef) => {
  const { fieldProps } = props;

  const editDom = <Input.Password ref={ref} allowClear {...fieldProps} />;

  const readDom = fieldProps?.value as ReactNode;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoFieldPassword);

import { forwardRef } from 'react';

import useModeRender from '../../hooks/useModeRender';
import NeoCode from './Code/code';

import enhanceField from '../enhanceField';
import type { NeoCodeProps, NeoCodeRef } from './types';

const NeoFieldCode = forwardRef((props: NeoCodeProps, ref: NeoCodeRef) => {
  const { fieldProps } = props;

  const editDom = <NeoCode ref={ref} {...fieldProps} />;

  const readDom = fieldProps?.value;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoFieldCode);

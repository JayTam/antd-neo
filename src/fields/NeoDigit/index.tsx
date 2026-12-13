import { InputNumber } from 'antd';
import type { Ref } from 'react';
import { forwardRef } from 'react';

import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import Digit from './digit';
import type { NeoDigitProps, NeoDigitRef } from './types';

const NeoDigital = forwardRef((props: NeoDigitProps, ref: Ref<NeoDigitRef>) => {
  const { fieldProps = {} } = props;
  const { controls = true } = fieldProps;

  const editDom = controls ? (
    <Digit {...fieldProps} ref={ref} />
  ) : (
    <InputNumber {...fieldProps} controls={false} ref={ref} />
  );

  const readDom = fieldProps?.value;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoDigital);

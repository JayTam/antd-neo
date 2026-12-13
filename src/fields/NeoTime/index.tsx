import { TimePicker } from 'antd';
import { forwardRef } from 'react';

import { FORMATE_TYPE, formateTime } from '../../components/NeoField/tools/formateDate';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import type { NeoTimeProps, NeoTimeRef } from './types';

const NeoTime = forwardRef((props: NeoTimeProps, ref: NeoTimeRef) => {
  const { fieldProps } = props;

  const editDom = <TimePicker ref={ref} allowClear {...fieldProps} />;

  const readDom = formateTime(fieldProps?.value, FORMATE_TYPE.time);

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoTime);

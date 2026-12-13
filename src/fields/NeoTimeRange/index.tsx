import { TimePicker } from 'antd';
import { forwardRef } from 'react';

import { FORMATE_TYPE, formateTimeRange } from '../../components/NeoField/tools/formateDate';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import type { NeoTimeRangeProps, NeoTimeRangeRef } from './types';
import { useLocale } from 'antd-neo/locale';

const NeoTimeRange = forwardRef((props: NeoTimeRangeProps, ref: NeoTimeRangeRef) => {
  const { fieldProps } = props;
  const { currentLocale } = useLocale('NeoField');

  const editDom = <TimePicker.RangePicker ref={ref} allowClear {...fieldProps} />;

  const readDom = formateTimeRange(currentLocale.dateSep, fieldProps?.value, FORMATE_TYPE.time);

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoTimeRange);

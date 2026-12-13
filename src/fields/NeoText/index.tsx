import { Input } from 'antd';
import { forwardRef, type ReactNode } from 'react';
import useModeRender from '../../hooks/useModeRender';
import ClickEditWrap from '../components/ClickEditWrap';
import enhanceField from '../enhanceField';
import type { NeoTextProps, NeoTextRef } from './types';

const NeoText = forwardRef((props: NeoTextProps, ref: NeoTextRef) => {
  const { fieldProps } = props;

  const editDom = <Input ref={ref} allowClear {...fieldProps} />;

  const readDom = fieldProps?.value as ReactNode;

  const clickEditDom = (
    <ClickEditWrap readDom={readDom} readOnly={fieldProps?.readOnly}>
      <Input ref={ref} bordered={false} allowClear {...fieldProps} />
    </ClickEditWrap>
  );

  return useModeRender(props, editDom, readDom, clickEditDom);
});

export default enhanceField(NeoText);

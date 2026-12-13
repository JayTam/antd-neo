import { Input } from 'antd';
import { forwardRef, type ReactNode } from 'react';

import useModeRender from '../../hooks/useModeRender';
import ClickEditWrap from '../components/ClickEditWrap';
import enhanceField from '../enhanceField';
import TextArea from './textArea';

import type { NeoTextAreaProps, NeoTextAreaRef } from './types';

const NeoTextArea = forwardRef((props: NeoTextAreaProps, ref: NeoTextAreaRef) => {
  const { fieldProps } = props;

  const editDom = <TextArea ref={ref} {...fieldProps} />;

  const readDom = fieldProps?.value as ReactNode;

  const clickEditDom = (
    <ClickEditWrap readDom={readDom} readOnly={fieldProps?.readOnly}>
      <Input.TextArea bordered={false} autoSize {...fieldProps} />
    </ClickEditWrap>
  );

  return useModeRender(props, editDom, readDom, clickEditDom);
});

export default enhanceField(NeoTextArea);

import { Input } from 'antd';
import type { GetRef } from 'antd';
import React from 'react';
import TableEditTextArea from './components/TableEditTextArea';
import type { NeoTextAreaProps } from './types';
import { useInFormList } from '../NeoFormList/context';

type TextAreaRef = GetRef<typeof Input.TextArea>;

const NeoTextArea = React.forwardRef<TextAreaRef, NeoTextAreaProps>((props, ref) => {
  const { inFormList } = useInFormList();

  if (inFormList) {
    return <TableEditTextArea {...props} ref={ref} />;
  }

  return <Input.TextArea allowClear {...props} ref={ref} />;
});

export default NeoTextArea;

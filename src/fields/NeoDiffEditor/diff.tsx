import { forwardRef } from 'react';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import NeoDiff from './Diff/diff';

import type { NeoDiffEditorProps, NeoDiffEditorRef } from './types';

const NeoDiffEditor = forwardRef((props: NeoDiffEditorProps, ref: NeoDiffEditorRef) => {
  const { fieldProps } = props;
  const editDom = <NeoDiff ref={ref} {...fieldProps} />;

  const readDom = <NeoDiff ref={ref} {...fieldProps} />;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoDiffEditor);

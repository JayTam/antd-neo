import { forwardRef } from 'react';
import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import RichText from './RichText/index';
import type { NeoRichTextProps, NeoRichTextRef } from './types';

const NeoRichText = forwardRef((props: NeoRichTextProps, ref: NeoRichTextRef) => {
  const { fieldProps } = props;

  const editDom = <RichText ref={ref} {...fieldProps} />;

  const readDom = <RichText ref={ref} toolbar={false} readOnly={true} {...fieldProps} />;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoRichText);

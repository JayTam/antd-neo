import { Skeleton } from 'antd';
import { forwardRef, lazy, Suspense } from 'react';
import type { NeoRichTextProps, NeoRichTextRef } from './types';

// 不能放在组件内部，会导致输入时闪现
const RichText = lazy(() => import('./richText'));

const NeoRichTextLazy = forwardRef((props: NeoRichTextProps, ref: NeoRichTextRef) => {
  return (
    <Suspense fallback={<Skeleton.Input style={{ height: 250 }} active block />}>
      <RichText {...props} ref={ref} />
    </Suspense>
  );
});

export default NeoRichTextLazy;

export type { NeoRichTextProps, NeoRichTextRef } from './types';

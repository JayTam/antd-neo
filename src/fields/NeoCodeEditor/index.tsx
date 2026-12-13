import { Skeleton } from 'antd';
import { forwardRef, lazy, Suspense } from 'react';
import type { NeoCodeProps, NeoCodeRef } from './types';

const CodeEditor = lazy(() => import('./code'));

const NeoCodeEditorLazy = forwardRef((props: NeoCodeProps, ref: NeoCodeRef) => {
  return (
    <Suspense fallback={<Skeleton.Input style={{ height: 250 }} active block />}>
      <CodeEditor {...props} ref={ref} />
    </Suspense>
  );
});

export default NeoCodeEditorLazy;

export type { NeoCodeProps, NeoCodeRef } from './types';

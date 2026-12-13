import { Skeleton } from 'antd';
import { forwardRef, lazy, Suspense } from 'react';
import type { NeoDiffEditorProps, NeoDiffEditorRef } from './types';

const DiffEditor = lazy(() => import('./diff'));

const NeoDiffEditorLazy = forwardRef((props: NeoDiffEditorProps, ref: NeoDiffEditorRef) => {
  return (
    <Suspense fallback={<Skeleton.Input style={{ height: 250 }} active block />}>
      <DiffEditor {...props} ref={ref} />
    </Suspense>
  );
});

export default NeoDiffEditorLazy;

export type { NeoDiffEditorProps, NeoDiffEditorRef } from './types';

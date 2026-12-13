/**
 * title: 加载状态
 * description:
 */

import { NeoTitle } from 'antd-neo';

export default () => {
  return (
    <>
      <NeoTitle loading title="标题" />
      <NeoTitle loading title="标题" extra={<div />} />
    </>
  );
};

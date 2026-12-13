/**
 * title: 大小
 * description:
 */

import { NeoTitle } from 'antd-neo';

export default () => {
  return (
    <>
      <NeoTitle title="小 - small" titleSize="small" />
      <NeoTitle title="中 - middle（默认）" titleSize="middle" />
      <NeoTitle title="大 - large" titleSize="large" />
      <NeoTitle title="超大 - XLarge" titleSize="XLarge" />
    </>
  );
};

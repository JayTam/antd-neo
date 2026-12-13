/**
 * title: 类型
 * description:
 */

import { NeoTitle } from 'antd-neo';

export default () => {
  return (
    <>
      <NeoTitle title="普通 - common" titleType="common" />
      <NeoTitle title="标志 - flag" titleType="flag" />
      <NeoTitle title="渐变 - gradient（专用类型）" titleType="gradient" />
      <NeoTitle title="区块 - block（devops专用类型）" titleType="block" />
    </>
  );
};

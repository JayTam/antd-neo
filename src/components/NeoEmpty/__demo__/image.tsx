/**
 * title: 缺省图
 * description:
 */

import { NeoEmpty } from 'antd-neo';
export default () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <NeoEmpty image="add" description="创建" />
      <NeoEmpty image="auth" description="暂无权限" />
      <NeoEmpty image="empty" description="暂无内容" />
      <NeoEmpty image="select" description="选择" />
      <NeoEmpty image="search" description="搜索为空" />
    </div>
  );
};

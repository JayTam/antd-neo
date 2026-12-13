/**
 * title: 基本使用
 * description:
 */

import { NeoEmpty } from 'antd-neo';
export default () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
      <NeoEmpty />
      <NeoEmpty linkText="去添加" onLink={() => alert('点击了去添加按钮')} />
    </div>
  );
};

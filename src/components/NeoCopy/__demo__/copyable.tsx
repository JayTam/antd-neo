/**
 * title: 复制按钮
 */

import { NeoCopy } from 'antd-neo';
import { Space } from 'antd';

export default () => {
  return (
    <Space direction="vertical">
      <NeoCopy type="copyable">我是需要复制的文本</NeoCopy>
      <NeoCopy type="copyable" text="text 参数传入">
        我是展示的元素，需要复制的文本在text配置
      </NeoCopy>
      <NeoCopy type="copyable" copyStyle={{ color: '#106FFB' }}>
        改变复制按钮颜色
      </NeoCopy>
    </Space>
  );
};

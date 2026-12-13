/**
 * title: 独立使用
 */

import { NeoActionButton } from 'antd-neo';
import { Space } from 'antd';

export default () => (
  <Space direction="vertical">
    <Space>
      <NeoActionButton type="link">按钮</NeoActionButton>
      <NeoActionButton type="link" tooltip="正常提示">
        提示
      </NeoActionButton>
      <NeoActionButton type="link" disabled={true} disabledTooltip="禁用提示">
        禁用
      </NeoActionButton>
    </Space>
    <Space>
      <NeoActionButton>按钮</NeoActionButton>
      <NeoActionButton tooltip="正常提示">提示</NeoActionButton>
      <NeoActionButton disabled={true} disabledTooltip="禁用提示">
        禁用
      </NeoActionButton>
    </Space>
  </Space>
);

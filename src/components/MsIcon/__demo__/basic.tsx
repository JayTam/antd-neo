/**
 * title: 基本使用
 * description: 不同主题的 Icon 组件名为图标名加主题做为后缀。
 */
import {
  EditOutlined,
  HeartOutlined,
  TagFilled,
  NodeIndexOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { Space } from 'antd';
import React from 'react';

const App: React.FC = () => (
  <Space>
    <NodeIndexOutlined style={{ color: '#1677ff' }} />
    <TagFilled />
    <EditOutlined />
    <HeartOutlined />
    <ReloadOutlined spin />
  </Space>
);

export default App;

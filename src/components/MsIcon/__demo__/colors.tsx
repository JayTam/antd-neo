/**
 * title: 多色图标
 * description: 根据主颜色自动生成底色。
 */
import { PlusCircleTwoTone, RightCircleTwoTone, FileTextTwoTone } from '@ant-design/icons';
import { Space } from 'antd';
import React from 'react';

const App: React.FC = () => (
  <Space>
    <FileTextTwoTone />
    <PlusCircleTwoTone twoToneColor="#eb2f96" />
    <RightCircleTwoTone twoToneColor="#52c41a" />
  </Space>
);

export default App;

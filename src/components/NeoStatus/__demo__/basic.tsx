/**
 * title: 基本使用
 * description:
 */

import { NeoStatus } from 'antd-neo';
import { Divider, Space } from 'antd';

export default () => {
  return (
    <>
      <div>
        <Space wrap>
          <NeoStatus color="success">success</NeoStatus>
          <NeoStatus color="processing">processing</NeoStatus>
          <NeoStatus color="error">error</NeoStatus>
          <NeoStatus color="warning">warning</NeoStatus>
          <NeoStatus color="default">default</NeoStatus>
        </Space>
      </div>
      <Divider />
      <div>
        <Space wrap>
          <NeoStatus color="red">red</NeoStatus>
          <NeoStatus color="coral">coral</NeoStatus>
          <NeoStatus color="darkKhaki">darkKhaki</NeoStatus>
          <NeoStatus color="green">green</NeoStatus>
          <NeoStatus color="royalBlue">royalBlue</NeoStatus>
          <NeoStatus color="cadetBlue">cadetBlue</NeoStatus>
          <NeoStatus color="darkGrey">darkGrey</NeoStatus>
          <NeoStatus color="steelBlue">steelBlue</NeoStatus>
          <NeoStatus color="blueViolet">blueViolet</NeoStatus>
          <NeoStatus color="mediumVioletRed">mediumVioletRed</NeoStatus>
          <NeoStatus color="mediumVioletRed">mediumVioletRed</NeoStatus>
          <NeoStatus color="yellowGreen">yellowGreen</NeoStatus>
          <NeoStatus color="darkBlue">darkBlue</NeoStatus>
        </Space>
      </div>
    </>
  );
};

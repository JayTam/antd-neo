/**
 * title: 标签
 * description:
 */

import { NeoStatus } from 'antd-neo';
import { Divider, Space } from 'antd';

export default () => {
  return (
    <>
      <Space wrap>
        <NeoStatus type="tag" color="success">
          success
        </NeoStatus>
        <NeoStatus type="tag" color="processing">
          processing
        </NeoStatus>
        <NeoStatus type="tag" color="error">
          error
        </NeoStatus>
        <NeoStatus type="tag" color="warning">
          warning
        </NeoStatus>
        <NeoStatus type="tag" color="default">
          default
        </NeoStatus>
      </Space>
      <Divider />
      <Space wrap>
        <NeoStatus type="tag" color="red">
          red
        </NeoStatus>
        <NeoStatus type="tag" color="coral">
          coral
        </NeoStatus>
        <NeoStatus type="tag" color="darkKhaki">
          darkKhaki
        </NeoStatus>
        <NeoStatus type="tag" color="green">
          green
        </NeoStatus>
        <NeoStatus type="tag" color="royalBlue">
          royalBlue
        </NeoStatus>
        <NeoStatus type="tag" color="cadetBlue">
          cadetBlue
        </NeoStatus>
        <NeoStatus type="tag" color="darkGrey">
          darkGrey
        </NeoStatus>
        <NeoStatus type="tag" color="steelBlue">
          steelBlue
        </NeoStatus>
        <NeoStatus type="tag" color="blueViolet">
          blueViolet
        </NeoStatus>
        <NeoStatus type="tag" color="mediumVioletRed">
          mediumVioletRed
        </NeoStatus>
        <NeoStatus type="tag" color="mediumVioletRed">
          mediumVioletRed
        </NeoStatus>
        <NeoStatus type="tag" color="yellowGreen">
          yellowGreen
        </NeoStatus>
        <NeoStatus type="tag" color="darkBlue">
          darkBlue
        </NeoStatus>
      </Space>
    </>
  );
};

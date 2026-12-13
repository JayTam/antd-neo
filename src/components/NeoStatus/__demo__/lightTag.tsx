/**
 * title: 重要状态
 * description:
 */

import { NeoStatus } from 'antd-neo';
import { Divider, Space } from 'antd';

export default () => {
  return (
    <>
      <Space wrap>
        <NeoStatus type="lightTag" color="success">
          success
        </NeoStatus>
        <NeoStatus type="lightTag" color="processing">
          processing
        </NeoStatus>
        <NeoStatus type="lightTag" color="error">
          error
        </NeoStatus>
        <NeoStatus type="lightTag" color="warning">
          warning
        </NeoStatus>
        <NeoStatus type="lightTag" color="default">
          default
        </NeoStatus>
      </Space>
      <Divider />
      <Space wrap>
        <NeoStatus type="lightTag" color="red">
          red
        </NeoStatus>
        <NeoStatus type="lightTag" color="coral">
          coral
        </NeoStatus>
        <NeoStatus type="lightTag" color="darkKhaki">
          darkKhaki
        </NeoStatus>
        <NeoStatus type="lightTag" color="green">
          green
        </NeoStatus>
        <NeoStatus type="lightTag" color="royalBlue">
          royalBlue
        </NeoStatus>
        <NeoStatus type="lightTag" color="cadetBlue">
          cadetBlue
        </NeoStatus>
        <NeoStatus type="lightTag" color="darkGrey">
          darkGrey
        </NeoStatus>
        <NeoStatus type="lightTag" color="steelBlue">
          steelBlue
        </NeoStatus>
        <NeoStatus type="lightTag" color="blueViolet">
          blueViolet
        </NeoStatus>
        <NeoStatus type="lightTag" color="mediumVioletRed">
          mediumVioletRed
        </NeoStatus>
        <NeoStatus type="lightTag" color="yellowGreen">
          yellowGreen
        </NeoStatus>
        <NeoStatus type="lightTag" color="darkBlue">
          darkBlue
        </NeoStatus>
      </Space>
    </>
  );
};

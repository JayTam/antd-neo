/**
 * title: 标签尺寸
 * description:
 */

import { NeoStatus } from 'antd-neo';
import { Space } from 'antd';

export default () => {
  return (
    <>
      <div>
        <Space wrap>
          <NeoStatus type="tag" size="mini">
            迷你尺寸
          </NeoStatus>
          <NeoStatus type="tag" size="small">
            默认尺寸
          </NeoStatus>
          <NeoStatus type="tag" size="middle">
            中型尺寸
          </NeoStatus>
          <NeoStatus type="tag" size="large">
            大型尺寸
          </NeoStatus>
        </Space>
      </div>
    </>
  );
};

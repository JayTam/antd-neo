/**
 * title: 元信息
 * description:
 */

import { LeftOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { NeoStatus, NeoTitle } from 'antd-neo';
import { Popover } from 'antd';

export default () => {
  return (
    <>
      <NeoTitle
        title="标题"
        titlePrefix={<LeftOutlined />}
        titleSuffix={<div>一段简单的描述....</div>}
      />
      <NeoTitle
        title="标题"
        titlePrefix={<LeftOutlined />}
        titleSuffix={
          <Popover content={'一段提示'} placement="right">
            <QuestionCircleOutlined />
          </Popover>
        }
      />
      <NeoTitle
        title="标题"
        titlePrefix={<LeftOutlined />}
        titleSuffix={
          <NeoStatus type="tag" color="success">
            运行中
          </NeoStatus>
        }
      />
    </>
  );
};

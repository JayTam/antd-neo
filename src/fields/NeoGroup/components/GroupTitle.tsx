import { QuestionCircleOutlined } from '@ant-design/icons';
import { NeoTitle } from 'antd-neo';
import type { NeoTitleProps } from 'antd-neo/components/NeoTitle/types';
import { Popover } from 'antd';
import { isNil } from 'lodash-es';
import type { ReactNode } from 'react';

type GroupTitleProps = NeoTitleProps & {
  tooltip?: ReactNode;
};

function GroupTitle(props: GroupTitleProps) {
  const { title, tooltip, titleType = 'gradient', extra, ...restProps } = props;

  if (isNil(title)) return;

  return (
    <NeoTitle
      {...restProps}
      title={title}
      titleType={titleType}
      titleSuffix={
        tooltip && (
          <Popover content={tooltip} placement="right">
            <QuestionCircleOutlined style={{ marginLeft: 8, cursor: 'pointer' }} />
          </Popover>
        )
      }
      extra={extra}
    />
  );
}

export default GroupTitle;

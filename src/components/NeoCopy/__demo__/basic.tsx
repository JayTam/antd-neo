/**
 * title: 基本使用
 */

import { NeoCopy } from 'antd-neo';
import { Button } from 'antd';

export default () => {
  return (
    <NeoCopy text="abcdefg">
      <Button>点击复制</Button>
    </NeoCopy>
  );
};

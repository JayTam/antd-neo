/**
 * title: 超长省略
 */

import { NeoCopy } from 'antd-neo';

export default () => {
  return (
    <div style={{ width: '150px' }}>
      <NeoCopy type="copyable" ellipsis>
        我是超长的文字描述，我是超长的文字描述，我是超长的文字描述，我是超长的文字描述
      </NeoCopy>
    </div>
  );
};

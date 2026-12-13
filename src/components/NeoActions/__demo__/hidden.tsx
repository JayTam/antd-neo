/**
 * title: 隐藏按钮
 * desc:
 */

import { NeoActions } from 'antd-neo';

export default () => {
  return (
    <>
      <NeoActions
        limit={3}
        items={[
          { label: '正常按钮1' },
          { label: '隐藏按钮2', hidden: true },
          { label: '正常按钮3' },
        ]}
      />
    </>
  );
};

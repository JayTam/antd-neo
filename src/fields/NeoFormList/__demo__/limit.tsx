/**
 * title: 数量限制
 * description: 超过 max 则隐藏底部新增按钮，低于 min 则隐藏删除按钮。
 */
import type { NeoFormColumns } from 'antd-neo';
import { NeoForm } from 'antd-neo';

export default () => {
  const columns: NeoFormColumns = [
    {
      title: '列表',
      valueType: 'formList',
      dataIndex: 'list',
      fieldProps: {
        min: 1,
        max: 3,
      },
      initialValue: [{ text1: 'text1', text2: 'text2' }],
      columns: [
        {
          title: '输入1',
          dataIndex: 'text1',
        },
        {
          title: '输入2',
          dataIndex: 'text2',
        },
      ],
    },
  ];

  return <NeoForm noCard columns={columns} />;
};

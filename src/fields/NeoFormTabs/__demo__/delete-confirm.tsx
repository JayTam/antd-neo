/**
 * title: 删除提示
 * description:
 */
import { NeoForm } from 'antd-neo';

export default () => {
  return (
    <NeoForm
      noCard
      columns={[
        {
          title: '列表',
          valueType: 'formTabs',
          dataIndex: 'list',
          fieldProps: {
            delPopconfirmProps: {
              title: '------自定义删除提示------',
              placement: 'right',
            },
          },
          initialValue: [
            {
              text1: 'text1',
              text2: 'text2',
            },
          ],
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
      ]}
    />
  );
};

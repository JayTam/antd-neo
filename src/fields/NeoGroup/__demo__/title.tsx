/**
 * title: 标题类型
 * description: 由于设计规范是 gradient，所以默认是 gradient，Devops设计规范是 block。
 */
import { NeoForm } from 'antd-neo';

export default () => {
  return (
    <NeoForm
      noCard
      submitter={{ render: () => null }}
      columns={[
        {
          title: '标题 - common',
          valueType: 'group',
          fieldProps: { titleType: 'common' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - gradient',
          valueType: 'group',
          fieldProps: { titleType: 'gradient' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - flag',
          valueType: 'group',
          fieldProps: { titleType: 'flag' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - block',
          valueType: 'group',
          fieldProps: { titleType: 'block' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
      ]}
    />
  );
};

import type { NeoDescriptionsActionType } from 'antd-neo';
import { NeoDescriptions } from 'antd-neo';
import { useRef } from 'react';

/**
 * title: 开发调试
 * debug: true
 * description:
 * background: "#f0f3f4"
 */
export default function Test() {
  const actionRef = useRef<NeoDescriptionsActionType>(null);
  return (
    <NeoDescriptions
      actionRef={actionRef}
      columns={[
        {
          title: '文本',
          dataIndex: 'text',
          editable: true,
        },
        {
          title: '选择器',
          dataIndex: 'select',
          editable: true,
        },
      ]}
      extra={{
        items: [
          {
            label: '打开所有editable',
            onClick: () =>
              actionRef.current?.openEditor({
                type: 'drawer',
                drawerProps: { title: '抽屉标题' },
              }),
          },
        ],
      }}
    />
  );
}

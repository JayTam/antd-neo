/**
 * title: 粘贴IP
 * description:
 */
import { NeoCopy, NeoForm } from 'antd-neo';

export default () => {
  return (
    <>
      <NeoForm
        noCard
        submitter={{ render: () => null }}
        columns={[
          {
            title: '复制IP',
            fieldRender: <NeoCopy type="copyable">192.168.0.1</NeoCopy>,
          },
          {
            title: 'ip',
            valueType: 'ip',
            fieldProps: { style: { width: 300 } },
          },
          {
            title: '复制网段',
            fieldRender: <NeoCopy type="copyable">192.168.0.1/16</NeoCopy>,
          },
          {
            title: '网段地址',
            valueType: 'ip',
            fieldProps: {
              cidrType: 'segment',
              style: { width: 300 },
            },
          },
        ]}
      />
    </>
  );
};

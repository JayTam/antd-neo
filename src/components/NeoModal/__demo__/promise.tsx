/**
 * title: Promise用法
 * description:
 */
import { NeoModal } from 'antd-neo';
import { Button, Space } from 'antd';

const sleep = (time = 1000) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(''), time);
  });

const PromiseResolveModal = NeoModal.create((props: { title: string }) => {
  const { title } = props;
  const modal = NeoModal.useModal();

  const handleOk = async () => {
    await sleep(1000);
    modal.resolve('resolve info...');
  };

  return (
    <NeoModal {...modal.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看提示信息</p>
    </NeoModal>
  );
});

const PromiseRejectModal = NeoModal.create((props: { title: string }) => {
  const { title } = props;
  const modal = NeoModal.useModal();

  const handleOk = async () => {
    await sleep(1000);
    modal.reject('reject info...');
    modal.close();
  };

  return (
    <NeoModal {...modal.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看提示信息</p>
    </NeoModal>
  );
});

export default () => {
  return (
    <Space>
      <Button
        onClick={() => NeoModal.open(PromiseResolveModal, { title: 'Resolve成功' }).then(alert)}
      >
        Resolve成功
      </Button>
      <Button
        onClick={() => NeoModal.open(PromiseRejectModal, { title: 'Reject失败' }).catch(alert)}
      >
        Reject失败
      </Button>
    </Space>
  );
};

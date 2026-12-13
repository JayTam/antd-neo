/**
 * title: Promise用法
 * description:
 */
import { NeoConfirm } from 'antd-neo';
import { Button, Space } from 'antd';

const sleep = (time = 1000) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(''), time);
  });

const PromiseResolveConfirm = NeoConfirm.create((props: { title: string }) => {
  const { title } = props;
  const confirm = NeoConfirm.useConfirm();

  const handleOk = async () => {
    await sleep(1000);
    confirm.resolve('弹窗Promise成功返回的内容');
    confirm.close();
  };

  return (
    <NeoConfirm {...confirm.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看控制台的消息</p>
    </NeoConfirm>
  );
});

const PromiseRejectConfirm = NeoConfirm.create((props: { title: string }) => {
  const { title } = props;
  const confirm = NeoConfirm.useConfirm();

  const handleOk = async () => {
    await sleep(1000);
    confirm.reject('弹窗Promise失败返回的内容');
    confirm.close();
  };

  return (
    <NeoConfirm {...confirm.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看控制台的消息</p>
    </NeoConfirm>
  );
});

export default () => {
  return (
    <Space>
      <Button
        onClick={() =>
          NeoConfirm.open(PromiseResolveConfirm, { title: 'Resolve 成功' }).then(console.log)
        }
      >
        Resolve 成功
      </Button>
      <Button
        onClick={() =>
          NeoConfirm.open(PromiseRejectConfirm, { title: 'Reject 失败' }).catch(console.log)
        }
      >
        Reject 失败
      </Button>
    </Space>
  );
};

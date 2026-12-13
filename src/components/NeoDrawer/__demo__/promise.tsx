/**
 * title: Promise用法
 * description:
 */
import { NeoDrawer } from 'antd-neo';
import { Button, Space } from 'antd';

const sleep = (time = 1000) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(''), time);
  });

const PromiseResolveDrawer = NeoDrawer.create((props: { title: string }) => {
  const { title } = props;
  const Drawer = NeoDrawer.useDrawer();

  const handleOk = async () => {
    await sleep(1000);
    Drawer.resolve('抽屉Promise成功返回的内容');
    Drawer.close();
  };

  return (
    <NeoDrawer {...Drawer.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看提示信息。</p>
    </NeoDrawer>
  );
});

const PromiseRejectDrawer = NeoDrawer.create((props: { title: string }) => {
  const { title } = props;
  const Drawer = NeoDrawer.useDrawer();

  const handleOk = async () => {
    await sleep(1000);
    Drawer.reject('抽屉Promise失败返回的内容');
    Drawer.close();
  };

  return (
    <NeoDrawer {...Drawer.props} title={title} onOk={handleOk}>
      <p>点击确认按钮等待1S之后，查看提示信息。</p>
    </NeoDrawer>
  );
});

export default () => {
  return (
    <Space>
      <Button
        onClick={() => NeoDrawer.open(PromiseResolveDrawer, { title: 'Resolve成功' }).then(alert)}
      >
        Promise成功
      </Button>
      <Button
        onClick={() => NeoDrawer.open(PromiseRejectDrawer, { title: 'Reject失败' }).catch(alert)}
      >
        Promise失败
      </Button>
    </Space>
  );
};

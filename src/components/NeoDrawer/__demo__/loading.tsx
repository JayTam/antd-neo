/**
 * title: 内置loading
 * description:
 */
import { NeoDrawer } from 'antd-neo';
import { Button } from 'antd';

const sleep = (time = 1000) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(''), time);
  });

const MyModal = NeoDrawer.create(() => {
  const modal = NeoDrawer.useDrawer();

  const handleOk = async () => {
    await sleep();
  };

  const handleCancel = async () => {
    await sleep();
  };

  return (
    <NeoDrawer {...modal.props} title={'弹窗标题'} onOk={handleOk} onCancel={handleCancel}>
      <p>一些描述...</p>
      <p>一些描述...</p>
      <p>一些描述...</p>
    </NeoDrawer>
  );
});

export default () => {
  return <Button onClick={() => NeoDrawer.open(MyModal)}>打开</Button>;
};

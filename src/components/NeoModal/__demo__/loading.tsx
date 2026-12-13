/**
 * title: 内置loading
 * description: onOk 和 onCancel 都是异步函数，组件内会控制loading的状态
 */
import { NeoModal } from 'antd-neo';
import { Button } from 'antd';

const sleep = (time = 1000) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(''), time);
  });

const MyModal = NeoModal.create(() => {
  const modal = NeoModal.useModal();

  const handleOk = async () => {
    await sleep();
  };

  const handleCancel = async () => {
    await sleep();
  };

  return (
    <NeoModal {...modal.props} title={'弹窗标题'} onOk={handleOk} onCancel={handleCancel}>
      <p>一些描述...</p>
      <p>一些描述...</p>
      <p>一些描述...</p>
    </NeoModal>
  );
});

export default () => {
  return <Button onClick={() => NeoModal.open(MyModal)}>打开</Button>;
};

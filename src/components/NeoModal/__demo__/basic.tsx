/**
 * title: 基本使用
 * description:
 */

import { NeoModal } from 'antd-neo';
import { Button } from 'antd';

const MyModal = NeoModal.create(() => {
  const modal = NeoModal.useModal();
  return (
    <NeoModal {...modal.props} title={'弹窗标题'}>
      <p>一些描述...</p>
      <p>一些描述...</p>
      <p>一些描述...</p>
    </NeoModal>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => NeoModal.open(MyModal)}>打开</Button>
    </>
  );
};

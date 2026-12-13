/**
 * title: 递归弹窗
 * description: 需使用 ModalHolder 将递归弹窗的组件层级设置在父弹窗组件中。
 */

import type { NeoModalHandlerType } from 'antd-neo';
import { NeoModal } from 'antd-neo';
import { Button } from 'antd';

const NestModal = NeoModal.create(({ index }: { index: number }) => {
  const modal = NeoModal.useModal();
  const modalHandler: NeoModalHandlerType = {};
  return (
    <NeoModal {...modal.props} title={`弹窗层级： ${index} 层`} footer={null}>
      <Button
        onClick={() => {
          modalHandler.open?.({ index: index + 1 });
        }}
      >
        循环打开
      </Button>
      <NeoModal.ModalHolder modal={NestModal} handler={modalHandler} />
    </NeoModal>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => NeoModal.open(NestModal, { index: 1 })}>打开</Button>
    </>
  );
};

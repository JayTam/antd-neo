/**
 * title: 尺寸宽度
 * description: size 控制标准化的宽度，需要自定义传入 width
 */
import type { NeoModalProps } from 'antd-neo';
import { NeoModal } from 'antd-neo';
import { Button, Space } from 'antd';

const MyModal = NeoModal.create((props: NeoModalProps) => {
  const modal = NeoModal.useModal();
  return (
    <NeoModal {...modal.props} {...props}>
      <p>一些内容...</p>
      <p>一些内容...</p>
      <p>一些内容...</p>
    </NeoModal>
  );
});

export default () => {
  return (
    <Space>
      <Button onClick={() => NeoModal.open(MyModal, { title: 'small', size: 'small' })}>
        small(500px)
      </Button>

      <Button onClick={() => NeoModal.open(MyModal, { title: 'middle', size: 'middle' })}>
        middle(700px)
      </Button>

      <Button onClick={() => NeoModal.open(MyModal, { title: 'large', size: 'large' })}>
        large(900px)
      </Button>

      <Button onClick={() => NeoModal.open(MyModal, { title: '自定义宽度 999px', width: 999 })}>
        width=999px
      </Button>
    </Space>
  );
};

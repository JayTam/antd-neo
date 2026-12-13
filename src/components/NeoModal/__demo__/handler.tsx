/**
 * title: 修改组件层级
 * description: NeoModal.open 打开的弹窗，组件层级位于 NeoConfigProvider 中，可使用 ModalHolder 修改组件层级。
 */

import type { NeoModalHandlerType } from 'antd-neo';
import { NeoModal } from 'antd-neo';
import { Button, Space } from 'antd';
import { useNavigate } from 'react-router';

const ChangedModal = NeoModal.create(() => {
  const modal = NeoModal.useModal();
  const navigate = useNavigate();

  return (
    <NeoModal {...modal.props} title={`改过组件层级弹窗`}>
      <p>
        页面组件销毁，弹窗会销毁，因为 ChangedModal 组件层级在页面组件。类似 Antd Modal 默认行为
      </p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
    </NeoModal>
  );
});

const CommonModal = NeoModal.create(() => {
  const modal = NeoModal.useModal();
  const navigate = useNavigate();

  return (
    <NeoModal {...modal.props} title={`普通弹窗`}>
      <p>页面组件销毁，弹窗不会销毁，因为 CommonModal 组件层级在 NeoConfigProvider 中。</p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
      <Button type="link" onClick={() => navigate(-1)}>
        返回
      </Button>
    </NeoModal>
  );
});

const App = () => {
  const modalHandler: NeoModalHandlerType = {};
  return (
    <>
      <Space>
        <Button onClick={() => NeoModal.open(CommonModal)}>普通弹窗</Button>
        <Button onClick={() => modalHandler.open?.()}>改过组件层级弹窗</Button>
      </Space>
      <NeoModal.ModalHolder modal={ChangedModal} handler={modalHandler} />
    </>
  );
};

export default App;

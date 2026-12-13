/**
 * title: 修改组件层级
 * description: NeoConfirm.open 打开的抽屉，组件层级位于 NeoConfigProvider 中，可使用 ConfirmHolder 修改组件层级。
 */

import type { NeoConfirmHandlerType } from 'antd-neo';
import { NeoConfirm } from 'antd-neo';
import { Button, Space } from 'antd';
import { useNavigate } from 'react-router';

const ChangedConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();
  const navigate = useNavigate();

  return (
    <NeoConfirm {...confirm.props} title={`改过组件层级抽屉`}>
      <p>
        页面组件销毁，抽屉会销毁，因为 ChangedConfirm 组件层级在页面组件。类似 Antd Modal 默认行为
      </p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
    </NeoConfirm>
  );
});

const CommonConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();
  const navigate = useNavigate();

  return (
    <NeoConfirm {...confirm.props} title={`普通抽屉`}>
      <p>页面组件销毁，抽屉不会销毁，因为 CommonConfirm 组件层级在 NeoConfigProvider 中。</p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
      <Button type="link" onClick={() => navigate(-1)}>
        返回
      </Button>
    </NeoConfirm>
  );
});

const App = () => {
  const confirmHandler: NeoConfirmHandlerType = {};
  return (
    <>
      <Space>
        <Button onClick={() => NeoConfirm.open(CommonConfirm)}>普通抽屉</Button>
        <Button onClick={() => confirmHandler.open?.()}>改过组件层级抽屉</Button>
      </Space>
      <NeoConfirm.ConfirmHolder confirm={ChangedConfirm} handler={confirmHandler} />
    </>
  );
};

export default App;

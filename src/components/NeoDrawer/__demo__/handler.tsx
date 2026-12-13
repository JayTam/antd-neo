/**
 * title: 修改组件层级
 * description: NeoDrawer.open 打开的抽屉，组件层级位于 NeoConfigProvider 中，可使用 DrawerHolder 修改组件层级。
 */

import type { NeoDrawerHandlerType } from 'antd-neo';
import { NeoDrawer } from 'antd-neo';
import { Button, Space } from 'antd';
import { useNavigate } from 'react-router';

const ChangedDrawer = NeoDrawer.create(() => {
  const drawer = NeoDrawer.useDrawer();
  const navigate = useNavigate();

  return (
    <NeoDrawer {...drawer.props} title={`改过组件层级抽屉`}>
      <p>
        页面组件销毁，抽屉会销毁，因为 ChangedDrawer 组件层级在页面组件。类似 Antd Drawer 默认行为
      </p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
    </NeoDrawer>
  );
});

const CommonDrawer = NeoDrawer.create(() => {
  const drawer = NeoDrawer.useDrawer();
  const navigate = useNavigate();

  return (
    <NeoDrawer {...drawer.props} title={`普通抽屉`}>
      <p>页面组件销毁，抽屉不会销毁，因为 CommonDrawer 组件层级在 NeoConfigProvider 中。</p>
      <Button type="link" onClick={() => navigate('/')}>
        点击跳转，销毁页面组件
      </Button>
      <Button type="link" onClick={() => navigate(-1)}>
        返回
      </Button>
    </NeoDrawer>
  );
});

const App = () => {
  const modalHandler: NeoDrawerHandlerType = {};
  return (
    <>
      <Space>
        <Button onClick={() => NeoDrawer.open(CommonDrawer)}>普通抽屉</Button>
        <Button onClick={() => modalHandler.open?.()}>改过组件层级抽屉</Button>
      </Space>
      <NeoDrawer.DrawerHolder drawer={ChangedDrawer} handler={modalHandler} />
    </>
  );
};

export default App;

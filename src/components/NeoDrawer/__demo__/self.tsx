/**
 * title: 递归抽屉
 * description: handler 绑定的对象是控制递归抽屉开关，它提供 show 和 hide 方法。
 */

import type { NeoDrawerHandlerType } from 'antd-neo';
import { NeoDrawer } from 'antd-neo';
import { Button } from 'antd';

const MyDrawer = NeoDrawer.create(({ index }: { index: number }) => {
  const drawer = NeoDrawer.useDrawer();
  const drawerHandler: NeoDrawerHandlerType = {};

  return (
    <NeoDrawer {...drawer.props} title={`抽屉层级： ${index} 层`} footer={null}>
      <Button
        onClick={() => {
          drawerHandler.open?.({ index: index + 1 });
        }}
      >
        循环打开
      </Button>
      <NeoDrawer.DrawerHolder drawer={MyDrawer} handler={drawerHandler} />
    </NeoDrawer>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => NeoDrawer.open(MyDrawer, { index: 1 })}>打开</Button>
    </>
  );
};

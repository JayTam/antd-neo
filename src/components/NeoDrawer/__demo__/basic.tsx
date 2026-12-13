/**
 * title: 基本使用
 * description:
 */

import { NeoDrawer } from 'antd-neo';
import { Button } from 'antd';

const MyDrawer = NeoDrawer.create(() => {
  const drawer = NeoDrawer.useDrawer();
  return (
    <NeoDrawer {...drawer.props} title={'抽屉标题'}>
      <p>一些描述...</p>
      <p>一些描述...</p>
      <p>一些描述...</p>
    </NeoDrawer>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => NeoDrawer.open(MyDrawer)}>打开</Button>
    </>
  );
};

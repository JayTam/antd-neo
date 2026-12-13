/**
 * title: 尺寸
 * description:
 */
import type { NeoDrawerProps } from 'antd-neo';
import { NeoDrawer } from 'antd-neo';
import { Button, Space } from 'antd';

const MyDrawer = NeoDrawer.create((props: NeoDrawerProps) => {
  const drawer = NeoDrawer.useDrawer();
  return (
    <NeoDrawer {...drawer.props} {...props}>
      <p>一些内容...</p>
      <p>一些内容...</p>
      <p>一些内容...</p>
    </NeoDrawer>
  );
});

export default () => {
  return (
    <Space>
      <Button onClick={() => NeoDrawer.open(MyDrawer, { title: 'small', size: 'small' })}>
        small(500px)
      </Button>

      <Button onClick={() => NeoDrawer.open(MyDrawer, { title: 'middle', size: 'middle' })}>
        middle(700px)
      </Button>

      <Button onClick={() => NeoDrawer.open(MyDrawer, { title: 'large', size: 'large' })}>
        large(900px)
      </Button>

      <Button onClick={() => NeoDrawer.open(MyDrawer, { title: '自定义宽度', width: 999 })}>
        width=999px
      </Button>
    </Space>
  );
};

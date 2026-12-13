/**
 * title: 开发调试
 * description:
 * debug: true
 */

import { NeoDrawer } from 'antd-neo';
import { Button } from 'antd';

const MyModal = NeoDrawer.create((props: { title: string }) => {
  const { title } = props;
  const drawer = NeoDrawer.useDrawer();

  const handleOk = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('');
        drawer.resolve('hello world');
        drawer.close();
      }, 2000);
    });
  };

  return <NeoDrawer {...drawer.props} onOk={handleOk} title={title} />;
});

export default () => {
  const handleOpen = () => {
    NeoDrawer.open(MyModal, { title: '你好你好' }).then(console.log);
  };

  return <Button onClick={handleOpen}>打开</Button>;
};

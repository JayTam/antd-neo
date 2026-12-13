/**
 * title: 开发调试
 * description:
 * debug: true
 */

import { NeoModal } from 'antd-neo';
import { Button } from 'antd';

const MyModal = NeoModal.create((props: { title: string }) => {
  const { title } = props;
  const modal = NeoModal.useModal();

  const handleOk = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('');
        modal.resolve('hello world');
        modal.close();
      }, 2000);
    });
  };

  return <NeoModal {...modal.props} onOk={handleOk} title={title} destroyOnClose={false} />;
});

export default () => {
  const handleOpen = () => {
    NeoModal.open(MyModal, { title: '你好你好' }).then(console.log);
  };

  return (
    <>
      <Button onClick={handleOpen}>打开</Button>
    </>
  );
};

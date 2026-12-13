/**
 * title: 开发调试
 * debug: true
 */
import { NeoConfirm } from 'antd-neo';
import { Button } from 'antd';

const sleep = (time = 2000) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(''), time);
  });
};

const MyConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();
  console.log('confirm.props', confirm.props);

  return (
    <NeoConfirm
      {...confirm.props}
      title="Do you Want to delete these items?"
      onOk={async () => {
        await sleep();
      }}
      onCancel={async () => {
        console.log('关闭');
      }}
    >
      Some descriptions
    </NeoConfirm>
  );
});

export default () => {
  return (
    <>
      <Button onClick={() => NeoConfirm.open(MyConfirm)}>打开</Button>
    </>
  );
};

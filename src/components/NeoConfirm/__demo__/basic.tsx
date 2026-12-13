/**
 * title: 基本使用
 */
import { NeoConfirm } from 'antd-neo';
import { Button } from 'antd';

const MyConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();

  return (
    <NeoConfirm {...confirm.props} title="确认要删除该实例吗？">
      一些描述...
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

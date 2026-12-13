/**
 * title: 尺寸
 * description:
 */
import { NeoConfirm } from 'antd-neo';
import { Button, Space } from 'antd';

const SmallConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();

  return (
    <NeoConfirm {...confirm.props} title="确认要删除该实例吗？" size="small">
      一些描述...
    </NeoConfirm>
  );
});

const MiddleConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();

  return (
    <NeoConfirm {...confirm.props} title="确认要删除该实例吗？" size="middle">
      一些描述...
    </NeoConfirm>
  );
});

const LargeConfirm = NeoConfirm.create(() => {
  const confirm = NeoConfirm.useConfirm();

  return (
    <NeoConfirm {...confirm.props} title="确认要删除该实例吗？" size="large">
      一些描述...
    </NeoConfirm>
  );
});

export default () => {
  return (
    <Space>
      <Button onClick={() => NeoConfirm.open(SmallConfirm)}>small(416px)</Button>
      <Button onClick={() => NeoConfirm.open(MiddleConfirm)}>middle(616px)</Button>
      <Button onClick={() => NeoConfirm.open(LargeConfirm)}>large(816px)</Button>
    </Space>
  );
};

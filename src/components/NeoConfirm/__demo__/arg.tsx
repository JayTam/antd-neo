/**
 * title: 外部传参
 * description:
 */
import { NeoConfirm } from 'antd-neo';
import { Button } from 'antd';

const ArgConfirm = NeoConfirm.create((props: { title: string; content: string }) => {
  const { title, content } = props;
  const confirm = NeoConfirm.useConfirm();

  return (
    <NeoConfirm {...confirm.props} title={title}>
      {content}
    </NeoConfirm>
  );
});

export default () => {
  return (
    <Button
      onClick={() =>
        NeoConfirm.open(ArgConfirm, {
          title: '传递参数',
          content: '这是在函数调用时，从外面传进来的内容',
        })
      }
    >
      打开
    </Button>
  );
};

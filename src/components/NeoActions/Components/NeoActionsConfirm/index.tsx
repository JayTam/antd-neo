import NeoConfirm from '../../../NeoConfirm';
import { isFunction } from 'lodash-es';
import type { NeoActionsItemConfirmType } from '../../types';
import { useLocale } from 'antd-neo/locale';

const NeoActionsConfirm = NeoConfirm.create((props: NeoActionsItemConfirmType) => {
  const { currentLocale } = useLocale('NeoActions');
  const confirm = NeoConfirm.useConfirm();
  const { title, showCancel = true, onConfirm, confirmTitle, ...resetProps } = props;

  return (
    <NeoConfirm
      {...resetProps}
      {...confirm.props}
      title={confirmTitle ?? currentLocale.confirm}
      cancelButtonProps={{ hidden: !showCancel }}
      onOk={async () => onConfirm?.()}
    >
      {isFunction(props.title) ? <props.title /> : props.title}
    </NeoConfirm>
  );
});

export default NeoActionsConfirm;

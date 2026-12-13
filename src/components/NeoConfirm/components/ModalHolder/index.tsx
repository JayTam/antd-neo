import { ModalHolder as NiceModalHolder } from 'antd-neo/components/NiceModal';
import type { NeoConfirmHandlerType } from '../../types';

const ConfirmHolder = (props: { confirm: React.FC<any>; handler: NeoConfirmHandlerType }) => {
  const { confirm, ...restProps } = props;
  return <NiceModalHolder modal={confirm} {...restProps} />;
};

export default ConfirmHolder;

import { ModalHolder as NiceModalHolder } from 'antd-neo/components/NiceModal';
import type { NeoModalHandlerType } from '../../types';

function ModalHolder<Props extends Record<string, any> = any>(
  props: { modal: React.FC<Props>; handler: NeoModalHandlerType } & Partial<Omit<Props, 'id'>>,
) {
  return <NiceModalHolder {...props} />;
}

export default ModalHolder;

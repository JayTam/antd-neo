import { ModalHolder as NiceModalHolder } from 'antd-neo/components/NiceModal';
import type { NeoDrawerHandlerType } from '../../types';

function DrawerHolder<Props extends Record<string, any> = any>(
  props: {
    drawer: React.FC<Props>;
    handler: NeoDrawerHandlerType;
  } & Partial<Omit<Props, 'id'>>,
) {
  const { drawer, ...restProps } = props;
  return <NiceModalHolder modal={drawer} {...restProps} />;
}

export default DrawerHolder;

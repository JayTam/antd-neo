import NiceModal, { antdDrawerV5, useModal } from '../NiceModal';

import type { ComponentType } from 'react';
import InternalNeoConfirm from './confirm';
import type { NeoConfirmProps, NeoConfirmHandlerType } from './types';
import ConfirmHolder from './components/ModalHolder';

type NeoConfirmHandler<Props = Record<string, unknown>> = {
  props: {
    open: boolean;
    onCancel: () => Promise<any>;
    onOk: () => Promise<any>;
    afterClose: () => void;
  };
  open: (args?: Props) => Promise<unknown>;
  close: () => Promise<unknown>;
  destroy: () => void;
  resolve: (args?: unknown) => void;
  reject: (args?: unknown) => void;
};

declare function UseConfirmFC(): NeoConfirmHandler;
// eslint-disable-next-line @typescript-eslint/unified-signatures
declare function UseConfirmFC(modal: string, args?: any): NeoConfirmHandler;

export type { NeoConfirmProps, NeoConfirmHandlerType };

type NeoDrawerComponent = ComponentType<NeoConfirmProps> & {
  useConfirm: typeof UseConfirmFC;
  create: typeof NiceModal.create;
  open: typeof NiceModal.show;
  close: typeof NiceModal.hide;
  destroy: typeof NiceModal.remove;
  ConfirmHolder: typeof ConfirmHolder;
};

const NeoConfirm = InternalNeoConfirm as unknown as NeoDrawerComponent;

NeoConfirm.useConfirm = ((...props: any) => {
  const drawer = (useModal as any).apply(props);
  drawer.props = antdDrawerV5(drawer);
  drawer.open = drawer.show;
  drawer.close = drawer.hide;
  drawer.destroy = drawer.remove;
  return drawer;
}) as any;

NeoConfirm.create = NiceModal.create;
NeoConfirm.open = NiceModal.show;
NeoConfirm.close = NiceModal.hide;
NeoConfirm.destroy = NiceModal.remove;
NeoConfirm.ConfirmHolder = ConfirmHolder;

export default NeoConfirm;

import NiceModal, { antdDrawerV5, useModal } from '../NiceModal';
import DrawerHolder from './components/DrawerHolder';
import InternalNeoModal from './drawer';

import type { ComponentType } from 'react';
import type { NeoDrawerProps, NeoDrawerHandlerType } from './types';

type NeoDrawerHandler<Props = Record<string, unknown>> = {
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

declare function UseDrawerFC(): NeoDrawerHandler;

export type { NeoDrawerHandlerType, NeoDrawerProps };

type NeoDrawerComponent = ComponentType<NeoDrawerProps> & {
  useDrawer: typeof UseDrawerFC;
  create: typeof NiceModal.create;
  open: typeof NiceModal.show;
  close: typeof NiceModal.hide;
  destroy: typeof NiceModal.remove;
  DrawerHolder: typeof DrawerHolder;
};

const NeoDrawer = InternalNeoModal as unknown as NeoDrawerComponent;

NeoDrawer.useDrawer = ((...props: any) => {
  const drawer = (useModal as any).apply(props);
  drawer.props = antdDrawerV5(drawer);
  drawer.open = drawer.show;
  drawer.close = drawer.hide;
  drawer.destroy = drawer.remove;
  return drawer;
}) as any;

NeoDrawer.create = NiceModal.create;
NeoDrawer.open = NiceModal.show;
NeoDrawer.close = NiceModal.hide;
NeoDrawer.destroy = NiceModal.remove;
NeoDrawer.DrawerHolder = DrawerHolder;

export default NeoDrawer;

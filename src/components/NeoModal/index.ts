import { Modal } from 'antd';
import { omit } from 'lodash-es';
import type { ComponentType } from 'react';
import NiceModal, { antdModalV5, useModal } from '../NiceModal';
import InternalNeoModal from './modal';
import type { NeoModalProps, NeoModalHandlerType } from './types';
import ModalHolder from './components/ModalHolder';

export type { NeoModalProps, NeoModalHandlerType };

type NeoModalHandler<Props = Record<string, unknown>> = {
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

declare function UseModalFC(): NeoModalHandler;

type NeoModalComponent = ComponentType<Omit<NeoModalProps, 'useModal'>> & {
  create: typeof NiceModal.create;
  useModal: typeof UseModalFC;
  open: typeof NiceModal.show;
  close: typeof NiceModal.hide;
  destroy: typeof NiceModal.remove;
  ModalHolder: typeof ModalHolder;
} & typeof Modal;

const NeoModal = InternalNeoModal as unknown as NeoModalComponent;

NeoModal.useModal = ((...props: any) => {
  const modal = (useModal as any).apply(props);
  const modalProps = antdModalV5(modal);
  const onClose = modalProps.onCancel;
  modal.props = { ...omit(modalProps, 'onCancel'), onClose };
  modal.open = modal.show;
  modal.close = modal.hide;
  modal.destroy = modal.remove;
  return modal;
}) as any;

NeoModal.info = Modal.info;
NeoModal.success = Modal.success;
NeoModal.warning = Modal.warning;
NeoModal.error = Modal.error;
NeoModal.destroyAll = Modal.destroyAll;

NeoModal.create = NiceModal.create;
NeoModal.open = NiceModal.show;
NeoModal.close = NiceModal.hide;
NeoModal.destroy = NiceModal.remove;
NeoModal.ModalHolder = ModalHolder;

export default NeoModal;

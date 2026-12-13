import type { NeoModalProps } from '../NeoModal';

export type NeoConfirmProps = NeoModalProps;

export type NeoConfirmHandlerType = {
  open?: (args?: any) => void;
  close?: () => void;
};

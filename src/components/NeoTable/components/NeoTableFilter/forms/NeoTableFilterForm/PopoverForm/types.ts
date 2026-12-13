import type { NeoFormProps } from 'antd-neo';
import type { NeoTableSearchType } from '../../../../../types';

export type PopoverFormProps<P, R, D> = Omit<NeoFormProps<P, R, D>, 'actionRef'> & {
  filterNum?: number;
  searchConfig?: NeoTableSearchType<P, R, D>;
  onSubmit?: () => void;
  onReset?: () => void;
  onClear?: () => void;
  getPopupContainer: (triggerNode: HTMLElement) => HTMLElement;
  actionRef?: React.Ref<PopoverFormActionType>;
};

export type PopoverFormActionType = {
  openEditor: () => void;
  closeEditor: () => void;
};

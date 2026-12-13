import NeoModal from 'antd-neo/components/NeoModal';
import type { ComponentType } from 'react';
import type { EditingActionControllerProps } from './EditingActionController';
import component from './EditingActionController';
import type { LocaleType } from 'antd-neo/locale';

type EditingActionControllerType = ComponentType<EditingActionControllerProps> & {
  checkEditingAction: (ref: React.RefObject<{ isEditing: boolean }>, locale: LocaleType) => boolean;
  warnEditing: (locale: LocaleType) => void;
};

const EditingActionController = component as EditingActionControllerType;

/**
 * 检测编辑状态，当前是否可以操作
 * @param ref
 * @returns
 */
EditingActionController.checkEditingAction = (ref, locale) => {
  if (ref.current?.isEditing) {
    NeoModal.warning({ title: locale?.global?.tip, content: locale?.NeoTable?.tipSaveEdit });
    return true;
  }
  return false;
};

EditingActionController.warnEditing = (locale) => {
  NeoModal.warning({ title: locale?.global?.tip, content: locale?.NeoTable?.tipSaveEdit });
};

export default EditingActionController;

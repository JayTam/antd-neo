import React from 'react';

import type { NeoTableEditableType } from '../types';

export type NeoTableEditableContextType = {
  tableAreaRef?: React.RefObject<HTMLDivElement>;
  editable?: NeoTableEditableType;
  globalEditing: boolean;
  rowEditing: Record<string, boolean>;
  setRowEditing: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  editRowRefs: React.RefObject<Record<string, any>>;
  reload: () => Promise<void>;
  addRow: () => void;
  rowKey: React.Key;
};

export const EditableContext = React.createContext<NeoTableEditableContextType>({
  editable: {},
  reload: () => new Promise(() => {}),
  addRow: () => {},
  globalEditing: false,
  rowEditing: {},
  setRowEditing: () => {},
  editRowRefs: { current: {} },
  rowKey: '',
});

export const useTableEditableContext = () => {
  const context = React.useContext(EditableContext);
  return context;
};

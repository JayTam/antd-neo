import React from 'react';
import { useContext } from 'react';

type ActionContextType = {
  inMenu: boolean;
};

export const NeoActionsContext = React.createContext<ActionContextType>({
  inMenu: false,
});

export function useActionContext() {
  return useContext(NeoActionsContext);
}

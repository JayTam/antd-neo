import React, { useContext } from 'react';

type NeoToolsExtraContextType = {
  setting: {
    initialLoading: boolean;
    open: () => void;
  };
  exporting: {
    initialLoading: boolean;
    open: () => void;
  };
};

export const NeoTableToolsExtraContext = React.createContext<NeoToolsExtraContextType>({
  setting: {
    initialLoading: false,
    open: () => {},
  },
  exporting: {
    initialLoading: false,
    open: () => {},
  },
});

export const useNeoTableToolsExtraContext = () => {
  return useContext(NeoTableToolsExtraContext);
};

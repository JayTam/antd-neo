import React, { useContext } from 'react';

type NeoToolsContextType = {
  reload: {
    loading: boolean;
    onReload: () => void;
  };
  size: {
    size: 'small' | 'middle' | 'medium' | 'large';
    setSize: React.Dispatch<React.SetStateAction<'small' | 'middle' | 'medium' | 'large'>>;
  };
  fullScreen: {
    isFullscreen: boolean;
    onToggleFullscreen: () => void;
  };
};

export const NeoTableToolsContext = React.createContext<NeoToolsContextType>({
  reload: {
    loading: false,
    onReload() {},
  },
  size: {
    size: 'small',
    setSize() {},
  },
  fullScreen: {
    isFullscreen: false,
    onToggleFullscreen() {},
  },
});

export const useNeoTableToolsContext = () => {
  return useContext(NeoTableToolsContext);
};

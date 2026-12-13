import React, { useContext } from 'react';
import type { NeoInModalDrawerContext } from '../types';

export const InModalDrawerContext = React.createContext<NeoInModalDrawerContext>({
  inContext: false,
});

export const useInModalDrawer = () => useContext(InModalDrawerContext);

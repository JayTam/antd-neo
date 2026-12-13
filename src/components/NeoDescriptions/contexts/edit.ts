import React from 'react';
import type { NeoDescriptionsEditContextType } from '../types';

export const NeoDescriptionsEditContext = React.createContext<NeoDescriptionsEditContextType>({
  openEditor: () => {},
});

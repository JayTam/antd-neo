import { useMemo } from 'react';
import { ModeContext } from '../../../contexts/mode';
import type { NeoBaseFormProps } from '../types';

function NeoFormModeProvider<D, P, R>(props: NeoBaseFormProps<D, P, R>) {
  const { enumLoadingType = 'default', emptyText = '-', children, mode = 'edit' } = props;

  const value = useMemo(
    () => ({ mode, enumLoadingType, emptyText }),
    [mode, enumLoadingType, emptyText],
  );

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export default NeoFormModeProvider;

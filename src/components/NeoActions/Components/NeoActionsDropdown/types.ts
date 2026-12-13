import type { ReactNode } from 'react';
import type { NeoActionsProps, NeoActionsRenderItems } from '../../types';

export type NeoActionsDropdownProps = {
  items?: NeoActionsRenderItems;
  ellipsisRender?: ReactNode;
} & Pick<
  NeoActionsProps,
  'actionsType' | 'moreType' | 'size' | 'moreText' | 'moreRender' | 'moreDropDownProps'
>;

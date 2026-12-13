import type { ComponentType } from 'react';
import NeoActionButton from './Components/NeoActionButton';
import Component from './actions';
import type { NeoActionsProps } from './types';

type CompoundedComponent = ComponentType<NeoActionsProps> & { Button: typeof NeoActionButton };

const NeoActions = Component as CompoundedComponent;

NeoActions.Button = NeoActionButton;

export default NeoActions;

export type { NeoActionsProps, NeoActionsItemType, NeoActionsItems } from './types';

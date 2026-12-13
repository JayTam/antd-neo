import { forwardRef } from 'react';
import RulesConfig from './components/RulesConfig';
import enhanceField from '../enhanceField';
import { ModeContext, useFieldModeContext } from 'antd-neo/components/NeoForm/contexts/mode';
import useModeRender from '../../hooks/useModeRender';

import type { NeoRulesConfigProps, NeoRulesConfigRef } from './type';

const NeoRulesConfigLazy = forwardRef((props: NeoRulesConfigProps, ref: NeoRulesConfigRef) => {
  const modeContext = useFieldModeContext(props);
  const { fieldProps, columns } = props || {};

  const editDom = <RulesConfig {...fieldProps} columns={columns} ref={ref} />;
  const readDom = <RulesConfig {...fieldProps} columns={columns} ref={ref} hideActionsButton />;
  const dom = useModeRender(props, editDom, readDom);
  return <ModeContext.Provider value={modeContext}>{dom}</ModeContext.Provider>;
});

export default enhanceField(NeoRulesConfigLazy as React.ComponentType<any>);

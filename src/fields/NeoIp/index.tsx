import type { Ref } from 'react';
import { forwardRef } from 'react';

import useModeRender from '../../hooks/useModeRender';
import enhanceField from '../enhanceField';
import Ip from './ip';

import type { NeoIpProps, NeoIpRef } from './types';

const NeoIp = forwardRef((props: NeoIpProps, ref: Ref<NeoIpRef>) => {
  const { fieldProps } = props;

  const editDom = <Ip ref={ref} {...fieldProps} />;

  const readDom = fieldProps?.value;

  return useModeRender(props, editDom, readDom);
});

export default enhanceField(NeoIp);

export type { NeoIpProps, NeoIpRef };

import { setComponent, setComponents } from '@antd-neo/schema-render';

import config from './config';
import NeoField from './field';

setComponents(config);

export const setField = setComponent;

export default NeoField;

export type { NeoFieldComponentType, NeoFieldExtendComponentType, NeoFieldProps } from './types';

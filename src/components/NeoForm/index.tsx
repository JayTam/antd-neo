import Form from './forms/NeoForm';
import type {
  NeoFormColumns,
  NeoFormColumnType,
  NeoFormInstance,
  NeoFormProps,
  NeoFormStepItemType,
} from './types';
import { transformColumnsToSchema } from './utils/schema';

type NeoFormComponent = typeof Form & { VALUE_ENUM_SYNC_BASE_PATH: '_valueEnum' };

const NeoForm = Form as NeoFormComponent;

NeoForm.VALUE_ENUM_SYNC_BASE_PATH = '_valueEnum';

export default NeoForm;

export type {
  NeoFormColumns,
  NeoFormColumnType,
  NeoFormInstance,
  NeoFormProps,
  NeoFormStepItemType,
};

export { transformColumnsToSchema };

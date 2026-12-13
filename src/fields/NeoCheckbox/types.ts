import type { NeoFiledRequestFieldPropsType } from 'antd-neo/hooks/useFieldRequest/types';
import type { GetProps } from 'antd';
import type { Checkbox } from 'antd';
import type { DefaultOptionType } from 'antd/es/select';
import type { NeoFieldBasePropsWithRequest } from '../../components/NeoField/types';

type AntCheckboxGroupProps = GetProps<typeof Checkbox.Group>;

export type CheckboxProps = Omit<AntCheckboxGroupProps, 'value' | 'defaultValue' | 'onChange'> & {
  value?: any[];
  defaultValue?: any[];
  onChange?: (value: any[], selectOptions: DefaultOptionType[]) => void;
  loading?: boolean;
} & NeoFiledRequestFieldPropsType;

export type NeoCheckboxProps = NeoFieldBasePropsWithRequest<CheckboxProps>;

export type NeoCheckboxRef = React.Ref<HTMLDivElement>;

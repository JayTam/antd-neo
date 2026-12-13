import type { NeoTableFiledNames } from 'antd-neo/components/NeoTable/types';
import type { InputProps, Select, SelectProps } from 'antd';
import type { ComponentProps, ReactNode } from 'react';
import type { NeoFieldBasePropsWithRequest } from '../../components/NeoField/types';

export type PaginationSelectProps = SelectProps & {
  searchKey?: string;
  fieldNames?: NeoTableFiledNames;
  dropdownFooterLeftRender?: ReactNode;
  searchInputProps?: InputProps;
};

export type NeoPaginationSelectProps = NeoFieldBasePropsWithRequest<PaginationSelectProps>;

export type NeoPaginationSelectRef = ComponentProps<typeof Select>['ref'];

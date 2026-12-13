import type { ReactNode } from 'react';
import type { NeoActionsProps } from '../NeoActions';
import type { NeoFormColumnType, NeoFormProps } from '../NeoForm';
import type { EditConfig } from '../NeoForm/types';

export type NeoDescriptionsProps<P, R, D> = Omit<
  NeoFormProps<P, R, D>,
  'columns' | 'actionRef' | 'title' | 'mode' | 'onFinish' | 'extra'
> & {
  onFinish?: (values: D, data: D) => Promise<void>;
  title?: ReactNode | ((data?: D) => ReactNode);
  titleType?: 'flag' | 'gradient' | 'common' | 'block';
  titleColumn?: NeoDescriptionsColumnType<D>;
  extra?: NeoActionsProps | ReactNode | ((data?: D) => NeoActionsProps | ReactNode);
  columns?: NeoDescriptionsColumns<D>;
  actionRef?: React.Ref<NeoDescriptionsActionType<D>>;
  refreshButton?: boolean;
  dataSource?: D;
  /** 编辑表单属性 */
  editFormProps?: Omit<
    NeoFormProps<P, R, D>,
    'columns' | 'initialValues' | 'title' | 'form' | 'formType' | 'column'
  >;
};

export type NeoDescriptionsActionType<D = any> = {
  openEditor: (config?: EditConfig<D>) => void;
  reload?: (loading?: boolean) => Promise<void>;
};

export type NeoDescriptionsColumnType<D> = Omit<NeoFormColumnType<D>, 'tooltip'>;

export type NeoDescriptionsColumns<D = any> = NeoDescriptionsColumnType<D>[];

export type NeoDescriptionsEditContextType<D = any> = {
  openEditor: (column: NeoDescriptionsColumnType<D>) => void;
};

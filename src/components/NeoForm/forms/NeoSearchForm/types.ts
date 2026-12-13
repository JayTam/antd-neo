import type { NeoFormColumns, NeoFormProps } from 'antd-neo';

export type NeoSearchFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  submitLoading?: boolean;
  mountInitialValues?: D;
  defaultCollapsed?: boolean;
  hiddenColumns?: NeoFormColumns<D>;
  onSubmit?: () => void;
};

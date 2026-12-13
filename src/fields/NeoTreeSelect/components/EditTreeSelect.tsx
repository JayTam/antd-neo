import type { PropsWithChildren, ReactElement } from 'react';
import { forwardRef } from 'react';
import type { NeoTreeSelectRef, TreeSelectProps } from '../types';
import { Row, Spin, TreeSelect } from 'antd';
import cls from 'classnames';
import { useFieldPopupContainer } from 'antd-neo/hooks';
import useMutipleClearBlur from '../../NeoSelect/hooks/useMutipleClearBlur';

type EditTreeSelectComponentType = (
  props: PropsWithChildren<TreeSelectProps> & { ref?: NeoTreeSelectRef },
) => ReactElement;

const EditTreeSelect = forwardRef((props: TreeSelectProps, ref: NeoTreeSelectRef) => {
  const { className, loading, initialLoading, ...restProps } = props;

  const { getPopupContainer } = useFieldPopupContainer();

  const dropdownLoadingNode = (
    <Row justify="center" style={{ padding: 30 }}>
      <Spin />
    </Row>
  );

  const extraProps = useMutipleClearBlur(props, ref, ({ multiple }) => !!multiple);

  return (
    <TreeSelect
      loading={loading}
      allowClear
      showSearch
      notFoundContent={loading ? dropdownLoadingNode : undefined}
      getPopupContainer={getPopupContainer}
      className={cls(initialLoading ? 'initial-loading' : undefined, className)}
      {...restProps}
      {...extraProps}
    />
  );
});

export default EditTreeSelect as EditTreeSelectComponentType;

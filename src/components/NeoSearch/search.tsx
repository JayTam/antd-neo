import { isUndefined } from 'lodash-es';
import NeoTable from '../NeoTable';
import type { DefaultSearchListPostRes, NeoSearchProps } from './types';

/**
 * 搜索组件
 */
function NeoSearch<P, R, D = DefaultSearchListPostRes<R>>(props: NeoSearchProps<P, R, D>) {
  const { toolbar, tableFooterLeftRender, columns } = props;
  const searchColumns = columns.map((column) => ({ ...column, search: true }));

  // 分页器前面的自定义区域，继承NeoTable的rowSelection配置
  const searchRowSelection = tableFooterLeftRender
    ? {
        type: 'radio',
        selectionButtonsMode: 'default',
        selectionButtonsRender: () => tableFooterLeftRender,
      }
    : undefined;

  return (
    <NeoTable
      {...(props as any)}
      rowSelection={searchRowSelection}
      columns={searchColumns}
      toolbar={{ ...toolbar, size: false, setting: false }}
      contentRender={isUndefined(props.children) ? () => null : props.children}
    />
  );
}

export default NeoSearch;

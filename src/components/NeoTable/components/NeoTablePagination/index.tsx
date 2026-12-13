import type { NeoTableProps } from 'antd-neo';
import { Pagination } from 'antd';
import NeoTableCursorPagination from './NeoTableCursorPagination';
import type { NeoTableCursorPaginationProps } from './NeoTableCursorPagination/types';
import { replaceMessage, useLocale } from 'antd-neo/locale';

type NeoTablePaginationProps<P, R, D> = NeoTableCursorPaginationProps<D> & {
  tableProps: NeoTableProps<P, R, D>;
};

function NeoTablePagination<P, R, D>(props: NeoTablePaginationProps<P, R, D>) {
  const { tableProps, ...paginationProps } = props;
  const { paginationType = 'page', pagination = {} } = tableProps;
  const { currentLocale } = useLocale('NeoTable');

  if (pagination === false) return <></>;

  /* 普通分页器 */
  if (paginationType === 'page') {
    return (
      <Pagination
        size="small"
        showSizeChanger
        showTotal={(value) => replaceMessage(currentLocale.countItem, { value })}
        {...(paginationProps as any)}
      />
    );
  }

  /* 游标分页器 */
  if (paginationType === 'cursor') {
    return <NeoTableCursorPagination {...(paginationProps as any)} />;
  }

  return <></>;
}

export default NeoTablePagination;

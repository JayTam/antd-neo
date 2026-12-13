import type { DefaultListPostRes } from 'antd-neo/components/types';
import type { ReactElement, Ref } from 'react';
import { forwardRef, useMemo } from 'react';
import NeoTableComponent from '../../table';

import type { NeoTableProps } from '../../types';
import { generateStoreName } from '../../utils/storeName';
import NeoTableColumnContainer from '../NeoTableColumnContainer';

const NeoTableWrapper = forwardRef(
  <P, R, D>(props: NeoTableProps<P, R, D>, ref: Ref<HTMLDivElement>) => {
    const {
      storeName: deprecatedStoreName,
      columnState: columnStateProps,
      columnExport: columnExportProps,
      columns,
    } = props;

    // 当新增列或删除列时，重置localStorage的存储key
    const columnState = useMemo(() => {
      const storeName =
        columnStateProps?.storeName ?? deprecatedStoreName ?? generateStoreName(columns);

      return { ...columnStateProps, storeName };
    }, [columnStateProps, columns, deprecatedStoreName]);

    const columnExportState = useMemo(() => {
      const defaultColumnSetStoreName = deprecatedStoreName ?? generateStoreName(columns);
      const columnSetStoreName =
        columnExportProps?.storeName ?? defaultColumnSetStoreName + '_export';

      return { ...columnExportProps, storeName: columnSetStoreName };
    }, [columnExportProps, columns, deprecatedStoreName]);

    // 过滤 hideInTable 的 columns
    const filteredColumns = useMemo(
      () => columns?.filter((column) => !column.hideInTable),
      [columns],
    );

    return (
      <NeoTableColumnContainer
        {...props}
        key={columnState?.storeName}
        columnState={columnState}
        columnExport={columnExportState}
        columns={filteredColumns}
      >
        {(tableColumns) => (
          <NeoTableComponent {...props} ref={ref} columns={columns} tableColumns={tableColumns} />
        )}
      </NeoTableColumnContainer>
    );
  },
);

export default NeoTableWrapper as <P, R, D = DefaultListPostRes<R>>(
  props: NeoTableProps<P, R, D> & { ref?: Ref<HTMLDivElement> },
) => ReactElement;

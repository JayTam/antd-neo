import { Table, type TableProps } from 'antd';
import { useColumnsResizable } from '../NeoTableColumnTitle/hook';
import type { NeoTableProps } from '../../types';
import { forwardRef } from 'react';

type NeoResizableTableProps = Omit<TableProps<any>, 'columns'> &
  Pick<NeoTableProps, 'columns' | 'columnsResizable'>;

const NeoResizableTable = forwardRef(
  // antd5 Table ref is rc-table Reference; keep outer API as HTMLDivElement for callers
  (props: NeoResizableTableProps, ref: React.Ref<HTMLDivElement>) => {
    const { components = {}, columns = [], columnsResizable, ...restProps } = props;

    const { columns: resizableColumns, ResizableTitle } = useColumnsResizable(
      columns,
      columnsResizable,
    );

    return (
      <Table
        ref={ref as any}
        {...restProps}
        columns={resizableColumns}
        components={{
          ...components,
          header: { cell: ResizableTitle, ...components?.header },
        }}
      />
    );
  },
);

export default NeoResizableTable;

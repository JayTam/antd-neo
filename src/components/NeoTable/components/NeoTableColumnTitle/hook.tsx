import { useDeepCompareEffect } from 'ahooks';
import type { TableColumnType as ColumnType } from 'antd';
import { cloneDeep } from 'lodash-es';
import { useMemo, useState } from 'react';
import type { ResizableProps } from 'react-resizable';
import type { NeoTableColumns } from '../../types';
import { columnsToKeys } from '../NeoTableColumnContainer/utils/column';
import NeoTableColumnTitle from './index';

/**
 * 列宽度拖移
 * 关闭：直接返回 columns
 * 开启：
 * @param originColumns
 * @param openColumnsResize
 * @returns
 */
export function useColumnsResizable(originColumns: NeoTableColumns, openColumnsResize = false) {
  const [widthList, setWidthList] = useState<(number | string | undefined)[]>([]);
  const columnKeys = columnsToKeys(originColumns);
  const columnWidths = originColumns.map((column) => column.width);

  useDeepCompareEffect(() => {
    setWidthList(originColumns.map((column) => column.width));
  }, [columnKeys, columnWidths]);

  const columns = useMemo(() => {
    return originColumns.map((column, index) => {
      if (column.width) {
        return {
          ...column,
          width: widthList[index],
          onHeaderCell: (col: any) => ({
            width: col.width,
            onResize: ((e, x) => {
              const { size } = x;
              setWidthList((prev) => {
                const newWidthList = cloneDeep(prev);
                newWidthList[index] = size.width;
                return newWidthList;
              });
            }) as ResizableProps['onResize'],
          }),
        };
      }
      return column;
    });
  }, [originColumns, widthList]);

  if (openColumnsResize) {
    return { columns: columns as ColumnType<any>[], ResizableTitle: NeoTableColumnTitle };
  } else {
    return { columns: originColumns as ColumnType<any>[], ResizableTitle: undefined };
  }
}

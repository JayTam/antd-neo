import type { NeoFormColumns, NeoTableColumnType } from 'antd-neo';
import { flatColumnsDeep } from 'antd-neo/utils';
import type { FormInstance } from 'antd';
import type { NamePath } from 'rc-field-form/lib/interface';

export function findDependenciesList(namePath: NamePath, columns: NeoFormColumns) {
  const temp: NamePath[] = [namePath];
  const result: NamePath[] = [namePath];

  const flatColumns = flatColumnsDeep(columns) as NeoTableColumnType[];

  while (temp.length) {
    const np = temp.shift();
    const dependColumn = flatColumns.find((column) => column.dependencies?.includes(np));
    if (dependColumn) {
      temp.push(dependColumn.dataIndex);
      result.push(dependColumn.dataIndex);
    }
  }

  return result;
}

export function clearValues(
  namePath: NamePath,
  columns: NeoFormColumns,
  form: FormInstance,
  changeConditionsNotSubmitted: boolean = true, // 变更条件不触发请求
) {
  const namePathList = findDependenciesList(namePath, columns);
  namePathList.forEach((np) => {
    form.setFieldValue(np, undefined);
  });

  if (changeConditionsNotSubmitted) form.submit();
}

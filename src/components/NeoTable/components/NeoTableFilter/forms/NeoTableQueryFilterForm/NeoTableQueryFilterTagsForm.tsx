import type { NeoFormColumns, NeoTableProps } from 'antd-neo';
import NeoTagsForm from 'antd-neo/components/NeoForm/forms/NeoTagsForm';
import type { NeoQueryFormProps } from 'antd-neo/components/NeoForm/forms/NeoQueryForm/types';
import { needSubmitForm } from 'antd-neo/components/NeoTable/utils';
import { useMount } from 'ahooks';
import { Form } from 'antd';
import { useMemo } from 'react';
import type { NeoTableFormExtraProps } from '../../types';
import { resolveFilterColumns } from '../../utils';

type NeoTableQueryFilterTagsFormProps<P, R, D> = Omit<NeoQueryFormProps<P, R, D>, 'columns'> & {
  columns?: NeoTableProps<P, R, D>['columns'];
  extraProps?: NeoTableFormExtraProps<P, R, D>;
};

function NeoTableQueryFilterTagsForm<P, R, D>(props: NeoTableQueryFilterTagsFormProps<P, R, D>) {
  const { form: formInstance, columns = [], extraProps = {}, ...formProps } = props;
  const { searchConfig, mountInitialValues, query } = extraProps;

  const [form] = Form.useForm(formInstance);

  // 在筛选区域展示的数量
  const QUERY_LIMIT = searchConfig?.showNumberInQueryFilter ?? 3;

  const { searchColumns, searchFormColumns, onlyFilterFormColumns } = resolveFilterColumns(columns);

  // query 类型，前三个
  const queryColumns = useMemo(() => {
    // 合并输入项
    const mergeInputColumns = searchColumns.filter(
      ({ valueType = 'text', mergeInputIncludeQuery = false }) =>
        valueType === 'text' && mergeInputIncludeQuery,
    );

    const queryLength =
      mergeInputColumns.length === 0 ? QUERY_LIMIT : QUERY_LIMIT + mergeInputColumns.length - 1;

    return searchColumns.filter((column, index) => index < queryLength) as NeoFormColumns;
  }, [QUERY_LIMIT, searchColumns]);

  /**
   * 针对NeoQueryForm中的选择类组件值改变就触发表单提交
   * 注意大坑：antd中一个form绑定多个Form，只有最有一个Form才能触发onValuesChange
   */
  const handleValuesChange = (changedValues: any, values: any) => {
    if (needSubmitForm(queryColumns, changedValues, values)) {
      // 解决 formItemProps.rules 异常
      setTimeout(() => form.submit(), 0);
    }
  };

  useMount(() => {
    if (mountInitialValues) {
      form.setFieldsValue(mountInitialValues as any);
    }
  });

  return (
    <NeoTagsForm
      {...formProps}
      form={form}
      initialValues={undefined}
      component={false}
      columns={[...searchFormColumns, ...onlyFilterFormColumns]}
      successNotify={false}
      onValuesChange={handleValuesChange}
      // 关闭表单缓存，使用table的缓存
      disabledFieldCache
      searchConfig={searchConfig}
      query={query}
    />
  );
}

export default NeoTableQueryFilterTagsForm;

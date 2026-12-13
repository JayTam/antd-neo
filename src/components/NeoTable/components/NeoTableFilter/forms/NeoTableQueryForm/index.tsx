import NeoQueryForm from 'antd-neo/components/NeoForm/forms/NeoQueryForm';
import { needSubmitForm } from 'antd-neo/components/NeoTable/utils';
import { useMount } from 'ahooks';
import { Form } from 'antd';
import { EditingActionController } from '../../../NeoTableEditable';
import { resolveFilterColumns } from '../../utils';
import type { NeoTableQueryFormProps } from './types';

function NeoTableQueryForm<P, R, D>(props: NeoTableQueryFormProps<P, R, D>) {
  const { form: formInstance, columns = [], extraProps = {}, ...formProps } = props;
  const { searchConfig, mountInitialValues } = extraProps;

  const [form] = Form.useForm(formInstance);

  const { searchFormColumns, hiddenFormColumns } = resolveFilterColumns(columns);

  /**
   * 针对NeoQueryForm中的选择类组件值改变就触发表单提交
   * 注意大坑：antd中一个form绑定多个Form，只有最有一个Form才能触发onValuesChange
   */
  const handleValuesChange = (changedValues: any, values: any) => {
    if (needSubmitForm(searchFormColumns, changedValues, values)) {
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
    <EditingActionController>
      <NeoQueryForm
        {...formProps}
        form={form}
        columns={searchFormColumns}
        hiddenColumns={hiddenFormColumns}
        successNotify={false}
        onValuesChange={handleValuesChange}
        // 关闭表单缓存，使用table的缓存
        disabledFieldCache
        searchConfig={searchConfig}
        mountInitialValues={mountInitialValues}
      />
    </EditingActionController>
  );
}

export default NeoTableQueryForm;

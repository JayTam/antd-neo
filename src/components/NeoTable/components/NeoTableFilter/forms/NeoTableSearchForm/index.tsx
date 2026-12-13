import NeoSearchForm from 'antd-neo/components/NeoForm/forms/NeoSearchForm';
import { useMount } from 'ahooks';
import { Form } from 'antd';
import { EditingActionController } from '../../../NeoTableEditable';
import { resolveFilterColumns } from '../../utils';
import type { NeoTableSearchFormProps } from './types';

const NeoTableSearchForm = <P, R, D>(props: NeoTableSearchFormProps<P, R, D>) => {
  const { form: formInstance, columns, extraProps = {}, ...formProps } = props;
  const { searchConfig, mountInitialValues } = extraProps;
  const [form] = Form.useForm(formInstance);

  const { searchFormColumns, hiddenFormColumns } = resolveFilterColumns(columns);

  useMount(() => {
    if (mountInitialValues) {
      form.setFieldsValue(mountInitialValues as any);
    }
  });

  return (
    <EditingActionController fullWidth>
      <NeoSearchForm
        {...formProps}
        form={form}
        columns={searchFormColumns}
        hiddenColumns={hiddenFormColumns}
        style={searchConfig?.style}
        className={searchConfig?.className}
        column={searchConfig?.column}
        labelCol={{ flex: searchConfig?.labelWidth, ...formProps?.labelCol }}
        defaultCollapsed={searchConfig?.defaultCollapsed}
        disabledFieldCache
      />
    </EditingActionController>
  );
};

export default NeoTableSearchForm;

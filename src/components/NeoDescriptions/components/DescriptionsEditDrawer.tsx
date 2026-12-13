import { Form } from 'antd';
import NeoDrawer from '../../NeoDrawer';
import type { NeoFormProps } from '../../NeoForm';
import { deepMerge } from 'antd-neo/utils';

import NeoForm from '../../NeoForm/forms/NeoForm';
import type { NeoDescriptionsProps } from '../types';

type DescriptionsEditDrawerProps = Omit<NeoFormProps, 'onFinish'> &
  Pick<NeoDescriptionsProps<any, any, any>, 'onFinish'>;

/**
 * 弹窗编辑抽屉，主要用于所有字段编辑
 */
const DescriptionsEditDrawer = NeoDrawer.create((props: DescriptionsEditDrawerProps) => {
  const { drawerProps, modalProps, ...formProps } = props;
  const [form] = Form.useForm();
  const drawer = NeoDrawer.useDrawer();

  return (
    <NeoForm
      {...formProps}
      column={1}
      form={form}
      formType="DrawerForm"
      drawerProps={{ ...drawerProps, ...drawer.props }}
      onFinish={async (values: any) => {
        const dataSource = formProps.initialValues ?? (formProps.dataSource as any) ?? {};
        await props.onFinish?.(values, deepMerge(dataSource, values));
        drawer.resolve(form.getFieldsValue());
      }}
    />
  );
});

export default DescriptionsEditDrawer;

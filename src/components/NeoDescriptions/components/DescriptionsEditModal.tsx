import { Form } from 'antd';

import type { NeoFormProps } from '../../NeoForm';
import NeoForm from '../../NeoForm/forms/NeoForm';
import NeoModal from '../../NeoModal';
import { deepMerge } from 'antd-neo/utils';
import type { NeoDescriptionsProps } from '../types';

type DescriptionsEditModalProps = Omit<NeoFormProps, 'onFinish'> &
  Pick<NeoDescriptionsProps<any, any, any>, 'onFinish'>;

/**
 * 弹窗编辑框，主要用于单项编辑
 */
const DescriptionsEditModal = NeoModal.create((props: DescriptionsEditModalProps) => {
  const { modalProps, drawerProps, ...formProps } = props;
  const modal = NeoModal.useModal();
  const [form] = Form.useForm();

  return (
    <NeoForm
      {...formProps}
      column={1}
      form={form}
      formType="ModalForm"
      modalProps={{ ...modalProps, ...modal.props }}
      onFinish={async (values) => {
        const dataSource = formProps.initialValues ?? (formProps.dataSource as any) ?? {};
        await props.onFinish?.(values, deepMerge(dataSource, values));
        modal.resolve(form.getFieldsValue());
      }}
    />
  );
});

export default DescriptionsEditModal;

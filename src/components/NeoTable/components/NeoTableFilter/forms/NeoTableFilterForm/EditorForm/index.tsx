import { CloseOutlined } from '@ant-design/icons';
import type { NeoFormProps } from 'antd-neo';
import NeoBaseForm from 'antd-neo/components/NeoForm/components/NeoBaseForm';
import { Button, Form, Row, Space } from 'antd';
import classNames from 'classnames';
import { omit } from 'lodash-es';
import type { NeoTableSearchType } from '../../../../../types';
import './index.less';
import { useLocale } from 'antd-neo/locale';

type EditFormProps<P, R, D> = NeoFormProps<P, R, D> & {
  searchConfig?: NeoTableSearchType<P, R, D>;
  onSubmit?: () => void;
  onReset?: () => void;
  onClose?: () => void;
  onClear?: () => void;
};

/**
 * 编辑表单
 * @param props
 * @returns
 */
function EditForm<P, R, D>(props: EditFormProps<P, R, D>) {
  const {
    searchConfig,
    form: formInstance,
    columns,
    onSubmit,
    onReset,
    onClose,
    onClear,
    ...formProps
  } = props;

  const [form] = Form.useForm(formInstance);
  const { currentLocale } = useLocale('NeoTable');

  const formColumns = columns?.map((column) => {
    return {
      ...column,
      _fieldProps: (fieldProps: any) => omit(fieldProps, 'style'),
    };
  });

  const handleSubmit = () => {
    form.validateFields().then(() => {
      form.submit();
      onSubmit?.();
    });
  };

  const handleReset = () => {
    onReset?.();
  };

  const handleClear = () => {
    onClear?.();
  };

  return (
    <div
      className={classNames('neo-editor-form-wrapper', searchConfig?.className)}
      style={searchConfig?.filterStyle}
    >
      <Row className="neo-editor-form-header" justify="space-between">
        <p className="neo-editor-form-title">{currentLocale.filterCondition}</p>
        <CloseOutlined className="neo-editor-form-close" onClick={onClose} />
      </Row>

      <NeoBaseForm
        layout="horizontal"
        colon={false}
        {...formProps}
        className={classNames('neo-editor-form', formProps.className)}
        style={formProps?.style ?? searchConfig?.style}
        form={form}
        columns={formColumns}
        loading={false}
        successNotify={false}
        setLoading={() => {}}
        column={searchConfig?.column ?? 2}
        labelCol={{ flex: searchConfig?.labelWidth, ...formProps?.labelCol }}
      />

      <Row justify="end">
        <Space>
          {searchConfig?.showClearBtn && (
            <Button onClick={handleClear}>{searchConfig?.clearText}</Button>
          )}
          {searchConfig?.showResetBtn && (
            <Button onClick={handleReset}>{searchConfig?.resetText}</Button>
          )}
          {searchConfig?.showSubmitBtn && (
            <Button type="primary" onClick={handleSubmit}>
              {searchConfig?.submitText}
            </Button>
          )}
        </Space>
      </Row>
    </div>
  );
}

export default EditForm;

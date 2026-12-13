import { Button, Form, Skeleton } from 'antd';
import { isFunction } from 'lodash-es';
import { useState } from 'react';
import NeoModal from '../../../NeoModal';
import NeoBaseForm from '../../components/NeoBaseForm';
import NeoSubmitterContainer from '../../components/NeoFormSubmitterContainer';

import type { NeoFormProps } from '../../types';
import useFormInitLoading from '../../hooks/useFormLoading';
import useFormSubmit from '../../hooks/useFormSubmit';
import NeoFormAnchor from '../../components/NeoFormAnchor';
import { useLocale } from 'antd-neo/locale';

/** 动画执行时长 */
const ANIMATION_DURATION = 300;

/**
 * 弹窗表单，formType=ModalForm
 * @param props
 * @returns
 */
function NeoModalForm<P, R, D>(props: NeoFormProps<P, R, D>) {
  const { title, width, modalProps, submitter, form: formInstance } = props;
  const { globalLocale } = useLocale();

  const [form] = Form.useForm(formInstance);
  const { loading, setLoading } = useFormInitLoading(props);
  const { submitLoading, setSubmitLoading, handleFinish, handleSubmit } = useFormSubmit(
    props,
    form,
    () => {
      // 触发真实的关闭
      modalProps?.onClose?.();
      // 弹窗延迟关闭loading，避免出现重复点击
      setTimeout(() => setSubmitLoading(false), ANIMATION_DURATION);
    },
  );

  /**
   * 关闭弹窗
   */
  const handleClose = async () => {
    // 用户监听的事件
    modalProps?.onCancel?.();
    // 触发真实的关闭
    modalProps?.onClose?.();
  };

  return (
    <>
      <NeoModal
        title={title}
        width={width}
        footer={
          <NeoSubmitterContainer {...props} form={form}>
            {loading ? (
              <>
                <Skeleton.Button active />
                <Skeleton.Button active />
              </>
            ) : (
              <>
                <Button
                  disabled={submitLoading}
                  onClick={handleClose}
                  {...submitter?.cancelBtnProps}
                >
                  {submitter?.cancelText ?? globalLocale.cancel}
                </Button>
                <Button
                  type="primary"
                  onClick={handleSubmit}
                  loading={submitLoading}
                  {...submitter?.submitBtnProps}
                >
                  {submitter?.submitText ?? globalLocale.ok}
                </Button>
              </>
            )}
          </NeoSubmitterContainer>
        }
        destroyOnClose={true}
        {...modalProps}
        // 由于 NeoForm 中的 ModalForm 不支持 onCancel 异步，所以重写
        onCancel={async () => modalProps?.onCancel?.()}
      >
        <NeoFormAnchor {...props} />

        <NeoBaseForm
          {...props}
          form={form}
          loading={loading}
          setLoading={setLoading}
          onFinish={handleFinish}
        />
      </NeoModal>
    </>
  );
}

export default NeoModalForm;

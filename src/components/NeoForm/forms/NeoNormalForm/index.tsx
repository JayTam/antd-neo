import { Button, Form, Skeleton } from 'antd';
import { omit } from 'lodash-es';

import NeoBaseForm from '../../components/NeoBaseForm';
import NeoFormCardContainer from '../../components/NeoFormCardContainer';
import NeoSubmitterContainer from '../../components/NeoFormSubmitterContainer';
import NeoFormResetButton from '../../components/NeoFormResetButton';

import { NeoTitle } from 'antd-neo';
import type { NeoFormProps } from '../../types';
import useFormSubmit from '../../hooks/useFormSubmit';
import useFormInitLoading from '../../hooks/useFormLoading';
import NeoFormAnchor from '../../components/NeoFormAnchor';
import { useLocale } from 'antd-neo/locale';

function NeoNormalForm<P, R, D>(props: NeoFormProps<P, R, D>) {
  const { form: formInstance, submitter } = props;

  const [form] = Form.useForm(formInstance);
  const { loading, setLoading } = useFormInitLoading(props);
  const { submitLoading, handleFinish, handleSubmit } = useFormSubmit(props, form);

  const { globalLocale } = useLocale();

  const titleRender = (
    <NeoTitle
      {...omit(props, 'children', 'className', 'style')}
      titleSize={props.noCard ? 'middle' : 'large'}
      titleType={props.titleType ?? (props.noCard ? 'gradient' : 'common')}
    />
  );

  const footerRender = (
    <NeoSubmitterContainer {...props}>
      {loading ? (
        <>
          <Skeleton.Button active />
          <Skeleton.Button active />
        </>
      ) : (
        <>
          <NeoFormResetButton disabled={submitLoading} {...props} />
          <Button
            type="primary"
            loading={submitLoading}
            onClick={handleSubmit}
            {...submitter?.submitBtnProps}
          >
            {submitter?.submitText ?? globalLocale.submit}
          </Button>
        </>
      )}
    </NeoSubmitterContainer>
  );

  return (
    <NeoFormCardContainer {...props}>
      <NeoFormAnchor {...props} />
      <NeoBaseForm
        {...props}
        form={form}
        titleRender={titleRender}
        footerRender={footerRender}
        loading={loading}
        setLoading={setLoading}
        onFinish={handleFinish}
      />
    </NeoFormCardContainer>
  );
}

export default NeoNormalForm;

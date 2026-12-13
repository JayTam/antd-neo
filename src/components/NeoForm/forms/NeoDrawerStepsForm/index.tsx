import type { NeoFormProps } from 'antd-neo';
import NeoDrawer from '../../../NeoDrawer';
import NeoStepsFormContainer from '../../components/NeoStepsFormContainer';

function NeoDrawerStepForm<P, R, D>(props: NeoFormProps<P, R, D>) {
  const { title, width, drawerProps } = props;

  return (
    <NeoStepsFormContainer
      {...props}
      footerRender={null}
      titleRender={null}
      onFinishSuccess={() => {
        drawerProps?.onClose?.();
      }}
    >
      {(formDom, submitDom) => (
        <NeoDrawer
          title={title}
          width={width}
          footer={submitDom}
          destroyOnClose={true}
          {...drawerProps}
          // 由于 NeoForm 中的 ModalForm 不支持 onCancel 异步，所以重写
          onCancel={async () => drawerProps?.onCancel?.()}
        >
          {formDom}
        </NeoDrawer>
      )}
    </NeoStepsFormContainer>
  );
}

export default NeoDrawerStepForm;

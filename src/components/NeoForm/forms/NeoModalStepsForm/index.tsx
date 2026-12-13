import NeoModal from '../../../NeoModal';
import NeoStepsFormContainer from '../../components/NeoStepsFormContainer';
import type { NeoFormProps } from '../../types';

/**
 * 分步弹窗表单
 * @param props
 * @returns
 */
function NeoModalStepsForm<P, R, D>(props: NeoFormProps<P, R, D>) {
  const { title, width, modalProps } = props;

  return (
    <NeoStepsFormContainer
      {...props}
      titleRender={null}
      footerRender={null}
      onFinishSuccess={() => {
        modalProps?.onClose?.();
      }}
    >
      {(formDom, submitDom) => (
        <NeoModal
          title={title}
          width={width}
          footer={submitDom}
          destroyOnClose={true}
          {...modalProps}
        >
          {formDom}
        </NeoModal>
      )}
    </NeoStepsFormContainer>
  );
}

export default NeoModalStepsForm;

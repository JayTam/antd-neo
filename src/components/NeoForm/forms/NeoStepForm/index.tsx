import NeoFormCardContainer from '../../components/NeoFormCardContainer';
import NeoStepsFormContainer from '../../components/NeoStepsFormContainer';
import type { NeoFormProps } from '../../types';

function NeoStepForm<P, R, D>(props: NeoFormProps<P, R, D>) {
  return (
    <NeoFormCardContainer {...props}>
      <NeoStepsFormContainer {...props}>{(formDom) => formDom}</NeoStepsFormContainer>
    </NeoFormCardContainer>
  );
}

export default NeoStepForm;

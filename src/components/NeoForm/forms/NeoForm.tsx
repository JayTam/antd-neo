import NeoTagsForm from './NeoTagsForm';
import NeoDrawerForm from './NeoDrawerForm';
import NeoDrawerStepForm from './NeoDrawerStepsForm';
import NeoModalForm from './NeoModalForm';
import NeoModalStepsForm from './NeoModalStepsForm';
import NeoNormalForm from './NeoNormalForm';
import NeoQueryForm from './NeoQueryForm';
import NeoSearchForm from './NeoSearchForm';
import NeoStepForm from './NeoStepForm';

import type { DefaultPostRes } from '../../types';
import type { NeoFormProps } from '../types';
import NeoFormColumnContainer from '../components/NeoFormColumnContainer';

const NeoForm = <P, R = any, D = DefaultPostRes<R>>(props: NeoFormProps<P, R, D>) => {
  const { formType = 'Form', columnSet } = props;

  function formRender(columns: NeoFormProps<P, R, D>['columns']) {
    // 查询表单
    if (formType === 'QueryForm') {
      return <NeoQueryForm {...props} columns={columns} />;
    }

    // 搜索表单
    if (formType === 'SearchForm') {
      return <NeoSearchForm {...props} columns={columns} />;
    }

    // 筛选
    if (formType === 'TagsForm') {
      return <NeoTagsForm {...props} columns={columns} />;
    }

    // 弹窗表单
    if (formType === 'ModalForm') {
      return <NeoModalForm {...props} columns={columns} />;
    }

    // 抽屉表单
    if (formType === 'DrawerForm') {
      return <NeoDrawerForm {...props} columns={columns} />;
    }

    // 分步表单
    if (formType === 'StepsForm') {
      return <NeoStepForm {...props} columns={columns} />;
    }

    // 弹窗分步表单
    if (formType === 'ModalStepsForm') {
      return <NeoModalStepsForm {...props} columns={columns} />;
    }

    // 抽屉分步表单
    if (formType === 'DrawerStepsForm') {
      return <NeoDrawerStepForm {...props} columns={columns} />;
    }

    // 普通表单
    if (formType === 'Form') {
      return <NeoNormalForm {...props} columns={columns} />;
    }
    return null;
  }

  if (columnSet?.enable) {
    return (
      <NeoFormColumnContainer {...props}>{(columns) => formRender(columns)}</NeoFormColumnContainer>
    );
  }

  return formRender(props.columns);
};

export default NeoForm;

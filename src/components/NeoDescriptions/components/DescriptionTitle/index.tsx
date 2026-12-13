import { NeoTitle } from 'antd-neo';
import { Form } from 'antd';
import { isFunction, isNil } from 'lodash-es';

import NeoField from '../../../NeoField';

import { useNeoPage } from 'antd-neo/components/NeoPage/contexts/page';
import type { NeoDescriptionsProps } from '../../types';
import ActionsTitle from './components/ActionsTitle';
import CopyableTitle from './components/CopyableTitle';
import DescriptionsExtra from './components/DescriptionsExtra';
import EditableTitle from './components/EditableTitle';

type DescriptionTitleProps<P, R, D> = NeoDescriptionsProps<P, R, D> & {
  loading?: boolean;
  refreshLoading?: boolean;
  onRefresh?: () => void;
};

function DescriptionTitle<P, R, D>(props: DescriptionTitleProps<P, R, D>) {
  const { noCard: _noCard, title, titleType, titleColumn, initialValues, loading, extra } = props;
  const form = Form.useFormInstance();

  const { inPage } = useNeoPage();
  const noCard = inPage ? true : _noCard;

  const hideTitle = isNil(title) && isNil(titleColumn);
  const titleExtra = isFunction(extra) ? extra(initialValues as D) : extra;
  const hideExtra = isNil(titleExtra);

  if (hideTitle && hideExtra) return null;

  // 子容器默认 gradient 类型
  const titleDom = isFunction(title) ? title(initialValues as D) : title;
  const type = titleType ?? (noCard ? 'gradient' : 'common');
  const titleSize = noCard ? 'middle' : 'large';
  const extraDom = <DescriptionsExtra {...props} extra={titleExtra} />;

  // titleColumn 模式
  if (titleColumn) {
    const fieldReadRender = isFunction(titleColumn.fieldReadRender)
      ? titleColumn.fieldReadRender?.(form)
      : titleColumn.fieldReadRender;

    return (
      <NeoTitle
        loading={loading}
        titleType={type}
        titleSize={titleSize}
        titleSuffix={
          <>
            <CopyableTitle titleColumn={titleColumn} />
            <EditableTitle titleColumn={titleColumn} />
            <ActionsTitle titleColumn={titleColumn} />
          </>
        }
        extra={extraDom}
        ignoreTitleReset
      >
        <Form.Item name={titleColumn?.dataIndex as any} noStyle {...titleColumn.formItemProps}>
          {fieldReadRender ? fieldReadRender : <NeoField valueType="text" ellipsis={false} />}
        </Form.Item>
      </NeoTitle>
    );
  }

  // title 模式
  return (
    <NeoTitle
      titleType={type}
      titleSize={titleSize}
      loading={loading}
      extra={extraDom}
      ignoreTitleReset
    >
      {titleDom}
    </NeoTitle>
  );
}

export default DescriptionTitle;

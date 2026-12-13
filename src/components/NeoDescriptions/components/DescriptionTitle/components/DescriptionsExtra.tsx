import { SyncOutlined } from '@ant-design/icons';

import type { NeoActionsProps } from 'antd-neo/components/NeoActions';
import NeoActions from 'antd-neo/components/NeoActions';
import { cloneDeepWithReactNode } from 'antd-neo/utils';
import { isArray, isFunction, isNil, isObject } from 'lodash-es';
import React from 'react';
import type { NeoDescriptionsProps } from '../../../types';
import { useLocale } from 'antd-neo/locale';

type DescriptionsExtraProps<P, R, D> = NeoDescriptionsProps<P, R, D> & {
  loading?: boolean;
  refreshLoading?: boolean;
  onRefresh?: () => void;
};

function DescriptionsExtra<P, R, D>(props: DescriptionsExtraProps<P, R, D>) {
  const { globalLocale } = useLocale();
  const {
    extra = { limit: 3, items: [] },
    request,
    refreshButton = true,
    refreshLoading,
    onRefresh,
  } = props;

  const refreshAction: any = isFunction(request)
    ? {
        size: 'small',
        type: 'link',
        icon: <SyncOutlined />,
        loading: refreshLoading,
        shape: 'circle',
        onClick: onRefresh,
        title: globalLocale.flush,
        label: globalLocale.flush,
      }
    : false;

  if (isNil(extra)) return null;
  // ReactNode
  if (React.isValidElement(extra)) return extra;
  // NeoActionProps
  if (isObject(extra)) {
    const actions = cloneDeepWithReactNode(extra) as NeoActionsProps;
    actions.limit = actions.limit ?? 3;
    // 头部添加刷新按钮
    if (isArray(actions.items) && refreshButton) {
      actions.items?.unshift(refreshAction);
    }
    return <NeoActions {...actions} />;
  }

  return null;
}

export default DescriptionsExtra;

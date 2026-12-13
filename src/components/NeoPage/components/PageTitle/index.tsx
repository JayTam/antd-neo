import { LeftOutlined } from '@ant-design/icons';
import { NeoConfigProvider, NeoTitle } from 'antd-neo';
import { valueEnumToOptions } from 'antd-neo/utils/valueEnum';
import { Tooltip } from 'antd';
import { get, isFunction, isNil } from 'lodash-es';
import React from 'react';
import NeoStatus from '../../../NeoStatus';
import type { NeoBasePageProps } from '../../types';
import PageExtra from './PageExtra';
import './index.less';
import usePagePathname from '../../hooks/usePagePathname';
import { useLocale } from 'antd-neo/locale';

export const CLASS_NAME_TYPE = {
  common: 'title-common',
  gradient: 'title-gradient',
  flag: 'title-flag',
  block: 'title-block',
};

type PageTitleProps<P, R, D> = NeoBasePageProps<P, R, D> & {
  loading?: boolean;
  refreshLoading?: boolean;
  onRefresh?: () => void;
};

const PageTitle = <P, R, D>(props: PageTitleProps<P, R, D>) => {
  const {
    title,
    titleStatus,
    titleStatusColumn,
    backButton = true,
    backTooltipProps,
    dataSource,
    onBack,
    loading,
    pageType,
    titleType,
    extra,
  } = props;

  const { back } = usePagePathname(props as NeoBasePageProps);
  const { pageAutoBack } = NeoConfigProvider.useConfig();
  const { currentLocale } = useLocale('NeoPage');
  const hideTitle = !(isFunction(title) ? title(dataSource) : title);
  const hideExtra = !(isFunction(extra) ? extra(dataSource) : extra);

  if (hideTitle && hideExtra && !backButton) return null;

  /**
   * 点击返回按钮
   * @returns
   */
  const handleOnBack = () => {
    if (onBack) onBack();
    else if (pageAutoBack) back();
    else history.back();
  };

  /**
   * 返回按钮
   * @returns
   */
  function backButtonRender() {
    if (pageType === 'subPage') return null;
    if (!backButton) return null;

    return (
      <Tooltip title={currentLocale.back} {...backTooltipProps}>
        <a className={'neo-page-back-btn'} onClick={() => handleOnBack()}>
          <LeftOutlined color="#1890ff" />
        </a>
      </Tooltip>
    );
  }

  /**
   * 标题状态
   */
  function titleStatusRender() {
    if (titleStatus) {
      return (
        <div className="neo-page-status">
          {isFunction(titleStatus) ? titleStatus(dataSource) : titleStatus}
        </div>
      );
    }
    if (titleStatusColumn) {
      const { dataIndex, valueEnum, valueEnumFiledNames } = titleStatusColumn;
      if (isNil(dataIndex)) return;
      const options = valueEnumToOptions(valueEnum, valueEnumFiledNames);
      const value = get(dataSource as object, dataIndex as any)?.toString();
      const item = options.find((option) => option.value == value);
      if (isNil(item)) return;

      return (
        <NeoStatus
          className="neo-page-status"
          color={item.color ?? item.status}
          icon={item.icon}
          type="tag"
        >
          {item.label ?? item.value}
        </NeoStatus>
      );
    }
  }

  if (isNil(title) && isNil(backButton)) return null;

  const titleDom = isFunction(title) ? title(dataSource) : title;

  // 如果是字符串
  const defaultType = pageType === 'page' ? 'common' : 'gradient';
  const type = titleType ?? defaultType;
  const titleSize = pageType === 'page' ? 'XLarge' : 'middle';

  return (
    <NeoTitle
      titleSize={titleSize}
      titleType={type}
      loading={loading}
      titlePrefix={backButtonRender()}
      titleSuffix={titleStatusRender()}
      extra={<PageExtra {...props} />}
    >
      {titleDom}
    </NeoTitle>
  );
};

export default PageTitle;

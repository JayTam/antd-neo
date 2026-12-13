import { NeoEmpty } from 'antd-neo';
import { Skeleton } from 'antd';
import classNames from 'classnames';
import { isFunction, isUndefined } from 'lodash-es';
import React, { useImperativeHandle } from 'react';
import type { DefaultPostRes } from '../../../types';
import { NeoPageContext, useNeoPage } from '../../contexts/page';
import usePageRequest from '../../hooks/usePageRequest';
import useTabsProps from '../../hooks/useTabsProps';
import type { NeoBasePageProps } from '../../types';
import NeoPageCardContainer from '../NeoPageCardContainer';
import PageTabs from '../PageTabs';
import PageTitle from '../PageTitle';
import './index.less';
import { useLocale } from 'antd-neo/locale';

function NeoBasePage<P, R, D = DefaultPostRes<R>>(props: NeoBasePageProps<P, R, D>) {
  const { children, pageType = 'page', actionRef, empty } = props;

  const isMainPage = pageType === 'page';

  const pageContext = useNeoPage();
  const { currentLocale } = useLocale('NeoPage');

  const { loading, data, refresh } = usePageRequest(props);

  const tabsProps = useTabsProps(props, data);

  useImperativeHandle(actionRef, () => ({ reload: refresh }));

  /**
   * 页面内容，包含Tabs
   * @returns
   */
  const contentRender = () => {
    if (loading) return <Skeleton active />;

    // 设置显示缺省图，并且接口调用失败时，显示缺省图
    if (empty && isUndefined(data)) {
      return React.isValidElement(empty) ? (
        empty
      ) : (
        <NeoEmpty
          image="empty"
          description={currentLocale.empty}
          size="large"
          style={{
            padding: '100px',
          }}
        />
      );
    }

    if (children) return isFunction(children) ? children(data ?? {}) : children;

    return <PageTabs {...props} tabsProps={tabsProps} loading={loading} />;
  };

  // 没有设置 request 的 SubPage，需要穿透到 Page 的 request，所以透传了 pageContext
  return (
    <NeoPageContext.Provider value={isMainPage ? { inPage: true, refresh } : pageContext}>
      <NeoPageCardContainer {...props}>
        <div className={classNames(isMainPage ? 'neo-page' : 'neo-sub-page')}>
          <PageTitle {...props} loading={loading} onRefresh={refresh} dataSource={data} />
          {contentRender()}
        </div>
      </NeoPageCardContainer>
    </NeoPageContext.Provider>
  );
}

export default NeoBasePage;

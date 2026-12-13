import { NeoLayout } from 'antd-neo';
import NeoConfigProvider from 'antd-neo/components/NeoConfigProvider';
import { breadcrumbs, filterBreadcrumbs } from 'antd-neo/components/NeoLayout/utils';
import { getSessionItem } from 'antd-neo/utils';
import { isString, merge } from 'lodash-es';
import type { LinkProps } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const usePageSession = () => {
  const { pathname } = useLocation();
  const { pageAutoBack } = NeoConfigProvider.useConfig();
  const { routes } = NeoLayout.useNeoLayout();

  /**
   * 跳转到NeoPage时调用的设置sessionStorage存储参数
   * @param url 跳转目标页面的url
   */
  const setUrlToSession = (url: LinkProps['to']) => {
    if (!pageAutoBack) return;
    // 跳转的目标pathname
    const targetPathname = isString(url) ? url.split('?')?.[0] : url?.pathname || '';
    // 提前获取跳转后的面包屑数据
    const breadcrumbList = filterBreadcrumbs(breadcrumbs(targetPathname, routes || []) ?? []);

    // 目标页面是否为当前页面的下级
    const isChildRouter = breadcrumbList.some((item) => item.path === pathname);
    if (isChildRouter) {
      // 设置sessionStorage
      const neoPageUrlParams = getSessionItem('neoPageUrlParams') || [];
      const mergeParams = merge(breadcrumbList, neoPageUrlParams)?.map(
        (item: Record<string, any>) => {
          return {
            path: item.path,
            params: item.path === pathname ? location.search + location.hash : item?.params,
          };
        },
      );
      // 设置延时的目的是当嵌套使用NeoPage时，销毁NeoPage时会清空session，所以需要设置延时等清空完再设置
      setTimeout(() => {
        sessionStorage.setItem('neoPageUrlParams', JSON.stringify(mergeParams));
      }, 100);
    }
  };

  return { setUrlToSession };
};

export default usePageSession;

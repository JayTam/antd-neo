import { useDeepCompareEffect } from 'ahooks';
import { flatMapDeep, nth } from 'lodash-es';
import { pathToRegexp } from 'path-to-regexp';
import { useState } from 'react';
import * as tmp from 'react-router';
import NeoLayout from '../../NeoLayout';

const rc = tmp as any;

function usePagePathname() {
  // react-router v5
  const history = rc.useHistory?.();
  // react-router v6
  const navigate = rc.useNavigate?.();

  // 当前页面是否在二级菜单中
  const [pageInChildrenRoutes, setPageInChildrenRoutes] = useState(false);
  // 父页面是否在二级菜单中
  const [parentPageInChildrenRoutes, setParentPageInChildrenRoutes] = useState(false);

  const location = rc.useLocation?.();

  const { breadcrumbList, childrenRoutes } = NeoLayout.useNeoLayout();

  // 当前页面的上级路由
  const parentPathname = nth(breadcrumbList, -2)?.path;

  useDeepCompareEffect(() => {
    // 如果没有二级菜单，则跳过
    if (childrenRoutes.length < 1) {
      return;
    }
    // 拍平二级菜单
    const flatChildrenRoutes = flatMapDeep(childrenRoutes, (node) => [
      node,
      ...(node.routes || []),
    ]);
    // 当前页面是否在二级菜单中
    const pageInChildren = flatChildrenRoutes.some((element) => {
      return (
        element.path &&
        !['*', '/*'].includes(element.path) &&
        pathToRegexp(element.path).exec(location.pathname)
      );
    });

    // 上级页面是否在二级菜单中
    const parentPageInChild = flatChildrenRoutes.some((element) => {
      return (
        element.path &&
        !['*', '/*'].includes(element.path) &&
        pathToRegexp(element.path).exec(parentPathname)
      );
    });
    setPageInChildrenRoutes(pageInChildren);
    setParentPageInChildrenRoutes(parentPageInChild);
  }, [childrenRoutes, breadcrumbList]);

  // 使用react-router方式跳转链接
  const routerBack = (url: string) => {
    if (!url) return window.history.back();
    if (history) {
      return history.push(url);
    }
    if (navigate) {
      return navigate(url);
    }
  };

  const back = () => {
    routerBack(parentPathname || '');
  };

  return { pageInChildrenRoutes, parentPageInChildrenRoutes, parentPathname, back };
}

export default usePagePathname;

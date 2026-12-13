import { nth } from 'lodash-es';
import * as tmp from 'react-router';
import NeoLayout from '../../NeoLayout';

const rc = tmp as any;

function usePagePathname() {
  // react-router v5
  const history = rc.useHistory?.();
  // react-router v6
  const navigate = rc.useNavigate?.();

  const { breadcrumbList } = NeoLayout.useNeoLayout();

  // 当前页面的上级路由
  const parentPathname = nth(breadcrumbList, -2)?.path;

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

  return { back };
}

export default usePagePathname;

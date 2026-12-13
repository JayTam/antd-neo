import { useNeoLayout } from '../../NeoLayout/context';
import type { NeoTableProps } from '../types';

/**
 * 本 hook 是帮助 sticky=true 转化成合适的配置，降低配置的复杂度
 * 由于业务系统的页面容器是局部滚动，导致 antd table 的 sticky=true 不能达到预期的效果
 */
function useSticky<P, R, D>(props: NeoTableProps<P, R, D>): NeoTableProps<P, R, D>['sticky'] {
  const { sticky } = props;
  const layout = useNeoLayout();

  if (sticky === true) {
    if (layout.inContext) {
      const neoLayoutPadding = 12;
      return {
        offsetHeader: -neoLayoutPadding,
        offsetScroll: -neoLayoutPadding,
        offsetSummary: -neoLayoutPadding,
        getContainer() {
          return layout?.pageRef?.current ?? document.body;
        },
      };
    }
  }

  return sticky;
}

export default useSticky;

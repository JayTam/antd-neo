import { useNeoFormContext } from 'antd-neo/components/NeoForm/contexts/form';
import { useNeoTableContext } from 'antd-neo/components/NeoTable/contexts/table';
import { useNeoFormTableContext } from 'antd-neo/fields/NeoFormTable/context';

/**
 * NeoTable 和 NeoFormTable 组件下，选择器的挂载点不能是父元素
 */
function useFieldPopupContainer() {
  const formTableContext = useNeoFormTableContext();
  const tableContext = useNeoTableContext();
  const formContext = useNeoFormContext();

  function getPopupContainer(triggerNode: HTMLElement): HTMLElement {
    if (formTableContext.inContext) {
      return formTableContext.popupMountRef?.current ?? triggerNode.parentElement ?? document.body;
    }

    if (tableContext.inContext) {
      return tableContext.popupMountRef?.current ?? triggerNode.parentElement ?? document.body;
    }

    if (formContext.getPopupContainer) {
      return formContext.getPopupContainer(triggerNode);
    }

    return triggerNode.parentElement ?? document.body;
  }

  return { getPopupContainer };
}

export default useFieldPopupContainer;

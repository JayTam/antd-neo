import NeoModal from 'antd-neo/components/NeoModal';
import { useMemo, useState } from 'react';
import ColumnSetModal from './ColumnSetModal';
import { NeoFormColumnContext } from '../../contexts/column';
import {
  columnStateToColumns,
  isEqualColumnState,
  mergeColumnState,
} from 'antd-neo/components/NeoTable/components/NeoTableColumnContainer/utils/state';
import type { NeoFormColumnContainerProps } from './types';
import { addKeyInColumns } from 'antd-neo/components/NeoTable/components/NeoTableColumnContainer/utils/column';
import { generateStoreName } from 'antd-neo/components/NeoTable/utils/storeName';
import useColumnSetState from 'antd-neo/components/NeoTable/components/NeoTableColumnContainer/hooks/useColumnSetState';
import { useAsyncEffect } from 'ahooks';
import { isNil } from 'lodash-es';

/**
 * 列设置，列数据导出容器，集中处理相关逻辑
 * @param props
 */
function NeoFormColumnContainer<P, R, D>(props: NeoFormColumnContainerProps<P, R, D>) {
  const { columns = [], columnSet, children } = props;

  const [settingInitialLoading, setSettingInitialLoading] = useState(true);

  /** 展示列 columns，所有 columns */
  const settingColumns = useMemo(() => addKeyInColumns(columns as any), [columns]);

  const columnSetProps = useMemo(() => {
    const storeName = columnSet?.storeName ?? generateStoreName(columns as any);
    return { storeName: storeName + '_form', ...columnSet };
  }, [columnSet, columns]);

  const setting = useColumnSetState(columnSetProps, settingColumns);

  /** 根据 columnState 还原成 columns */
  const formColumns = useMemo(
    () => columnStateToColumns(setting.state, settingColumns),
    [setting, settingColumns],
  );

  /**
   * 打开列设置的弹窗
   */
  function handleOpenColumnSetModal() {
    return NeoModal.open(ColumnSetModal, {
      columns: settingColumns,
      defaultState: setting.state,
      resetState: columnSetProps?.defaultValue,
      async onFinish(newSetState) {
        await setting.setAsync(newSetState);
      },
    });
  }

  useAsyncEffect(async () => {
    if (isNil(columnSetProps?.defaultValue)) {
      try {
        const remoteState = await setting.getAsync();
        const localState = setting.getLocalState();
        if (setting.persistenceMode === 'request') {
          const mergedState = mergeColumnState(localState, remoteState);
          setting.setState(mergedState);
        }
        if (setting.persistenceMode === 'store') {
          const isEqualState = await isEqualColumnState(localState, remoteState);
          if (isEqualState) {
            setting.setState(remoteState);
          } else {
            const localState = setting.getLocalState();
            await setting.setAsync(localState);
          }
        }
      } finally {
        setSettingInitialLoading(false);
      }
    }
  }, [settingColumns.length]);

  if (settingInitialLoading) return null;

  return (
    <NeoFormColumnContext.Provider value={{ openColumnSet: handleOpenColumnSetModal }}>
      {children(formColumns as any)}
    </NeoFormColumnContext.Provider>
  );
}

export default NeoFormColumnContainer;

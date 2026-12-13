import type { NeoActionsItemType } from 'antd-neo/components/NeoActions/types';
import { Button, Space } from 'antd';
import { isBoolean, isFunction, isNil } from 'lodash-es';
import NeoActions from '../../../NeoActions';
import type { NeoTableSelectionProps } from './types';
import { replaceMessage, useLocale } from 'antd-neo/locale';

function NeoTableSelection<P, R, D>(props: NeoTableSelectionProps<P, R, D>) {
  const {
    originRowSelection: rowSelection,
    selectedRows,
    selectedRowKeys,
    updateDefault,
    clearSelected,
    open,
    setOpen,
    currentOpenSelectionKeyRef,
    tableProps = {},
  } = props;

  const { currentLocale, globalLocale } = useLocale('NeoTable');

  if (rowSelection === false || isNil(rowSelection)) return <></>;

  const isCheckbox = (rowSelection?.type ?? 'checkbox') === 'checkbox';

  // 自定义渲染
  const selectionButtonsRender =
    tableProps.selectionButtonsRender ?? rowSelection.selectionButtonsRender;
  // 自定义配置
  const selectionButtons = rowSelection?.selectionButtons;

  switch (rowSelection.selectionButtonsMode) {
    case undefined:
    case 'default': {
      if (isFunction(selectionButtonsRender)) {
        return (
          <Space>
            {isCheckbox && (
              <div>
                {replaceMessage(currentLocale.selectCountItem, {
                  count: selectedRowKeys?.length ?? 0,
                })}
              </div>
            )}
            {selectionButtonsRender?.(selectedRowKeys, selectedRows)}
          </Space>
        );
      }
      if (isFunction(selectionButtons)) {
        const actionProps = selectionButtons?.(selectedRowKeys, selectedRows);
        return (
          <Space>
            {isCheckbox && (
              <div>
                {replaceMessage(currentLocale.selectCountItem, {
                  count: selectedRowKeys?.length ?? 0,
                })}
              </div>
            )}
            {<NeoActions {...actionProps} actionsType="button" />}
          </Space>
        );
      }
    }
    case 'multiple': {
      if (isFunction(selectionButtons)) {
        const actionProps = selectionButtons?.(selectedRowKeys, selectedRows);

        const items = actionProps.items?.map((item, index) => {
          if (isBoolean(item)) return item;
          const key = item.key ?? index;
          return {
            ...item,
            onClick() {
              currentOpenSelectionKeyRef.current = key;
              updateDefault();
              setOpen(true);
            },
          };
        });

        const currentItem = actionProps.items?.find((item, index) => {
          if (isBoolean(item)) return false;
          return (
            currentOpenSelectionKeyRef.current === item.key ||
            currentOpenSelectionKeyRef.current === index
          );
        }) as NeoActionsItemType;

        if (open) {
          return (
            <Space>
              {isCheckbox && (
                <div>
                  {currentItem?.label}{' '}
                  {replaceMessage(currentLocale.selectCountItem, {
                    count: selectedRowKeys?.length ?? 0,
                  })}
                </div>
              )}
              <Button
                onClick={() => {
                  currentItem?.onClick?.();
                  setOpen(false);
                  currentOpenSelectionKeyRef.current = undefined;
                  clearSelected();
                }}
                disabled={selectedRowKeys.length === 0}
              >
                {globalLocale.confirm}
              </Button>
              <Button
                onClick={() => {
                  setOpen(false);
                  currentOpenSelectionKeyRef.current = undefined;
                  clearSelected();
                }}
              >
                {globalLocale.cancel}
              </Button>
            </Space>
          );
        }

        return <NeoActions {...actionProps} items={items} actionsType="button" />;
      }
    }
  }

  return <></>;
}

export default NeoTableSelection;

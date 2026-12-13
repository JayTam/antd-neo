import type { NeoDescriptionsColumnType } from 'antd-neo';
import { NeoDescriptionsEditContext } from 'antd-neo/components/NeoDescriptions/contexts/edit';
import type { EditConfig } from 'antd-neo/components/NeoForm/types';
import { useLocale } from 'antd-neo/locale';
import { cloneDeepWithReactNode } from 'antd-neo/utils';
import { Button, Tooltip } from 'antd';
import { isObject } from 'lodash-es';
import { useContext } from 'react';

type EditFieldProps<D> = { column: NeoDescriptionsColumnType<D> };

/**
 * 编辑按钮组件
 * @param param0
 * @returns
 */
function EditField<D>(props: EditFieldProps<D>) {
  const { column } = props;
  const { openEditor } = useContext(NeoDescriptionsEditContext);

  const { globalLocale } = useLocale();

  const editable = column?.editable as EditConfig<D>;

  if (!editable) return null;

  if (isObject(editable) && editable.type === 'none') return null;

  const { editIcon, editText = globalLocale.edit, editTooltip } = editable;

  function handleClick() {
    openEditor(cloneDeepWithReactNode(column));
  }

  return (
    <Tooltip title={editTooltip}>
      <Button size="small" type="link" icon={editIcon} onClick={handleClick}>
        {editText}
      </Button>
    </Tooltip>
  );
}

export default EditField;

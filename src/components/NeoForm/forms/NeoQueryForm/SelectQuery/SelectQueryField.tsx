import type { NeoFormColumnType } from 'antd-neo';
import type { NeoTableSearchType } from 'antd-neo/components/NeoTable/types';
import type { InputRef, SelectProps } from 'antd';
import { Form, Input, Select } from 'antd';
import cs from 'classnames';
import { isFunction, omit } from 'lodash-es';
import { useRef } from 'react';

type SelectQueryFieldProps<P, R, D> = {
  currentColumn?: NeoFormColumnType<D>;
  options?: SelectProps['options'];
  selectKey?: string;
  onSelectChange?: (value: any) => void;
  id?: string;
  value?: string;
  searchConfig?: NeoTableSearchType<P, R, D>;
  onChange?: () => void;
  onSearch?: () => void;
};

function SelectQueryField<P, R, D>(props: SelectQueryFieldProps<P, R, D>) {
  const {
    id,
    value,
    onChange,
    currentColumn,
    options = [],
    selectKey,
    searchConfig,
    onSearch,
    onSelectChange,
  } = props;

  const form = Form.useFormInstance();
  const ref = useRef<InputRef>(null);

  const handleSearch = () => {
    if (isFunction(onSearch)) {
      onSearch?.();
    } else {
      form.submit();
    }
    ref.current?.blur();
  };

  return (
    <Input.Group
      compact
      className={cs('neo-select-query', searchConfig?.className)}
      style={searchConfig?.style}
    >
      {/* 选择器，2个以上选项才显示 */}
      {options.length > 1 ? (
        <Select
          className={cs('neo-select-query-select')}
          options={options}
          value={selectKey}
          style={searchConfig?.querySelectStyle}
          onChange={onSelectChange}
          data-testid={'neo-query-merged-select'}
          // 这里不能挂载到父节点，会被 Table rowSelection 遮住
          // getPopupContainer={(triggerNode) => triggerNode.parentElement}
        />
      ) : null}
      {/* 搜索器 */}
      <Input.Search
        ref={ref}
        id={id}
        value={value}
        onChange={onChange}
        allowClear
        className={cs('neo-select-query-search')}
        placeholder={(currentColumn?.fieldProps as any)?.placeholder}
        onSearch={handleSearch}
        {...omit(currentColumn?.fieldProps, 'style', 'selectStyle', 'searchStyle')}
        style={searchConfig?.querySearchStyle}
      />
    </Input.Group>
  );
}

export default SelectQueryField;

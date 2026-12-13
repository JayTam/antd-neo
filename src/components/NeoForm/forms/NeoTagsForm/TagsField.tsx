import { CloseOutlined } from '@ant-design/icons';

import type { NeoFormColumns, NeoFormColumnType, NeoTableColumnType } from 'antd-neo';
import type { FormInstance } from 'antd';
import { Col, Tooltip } from 'antd';
import { get, isFunction, isNil, omit } from 'lodash-es';

import NeoField from '../../../NeoField';
import { clearValues } from './utils';
import { useLocale } from 'antd-neo/locale';

type TagsFieldProps = Omit<NeoFormColumnType, 'columns' | 'valueType'> &
  Pick<NeoTableColumnType, 'splitFilterTags'> & {
    valueType?: any;
    value?: any;
    onChange?: any;
    query?: Record<string, any>;
    form: FormInstance;
    columns: NeoFormColumns;
    hideCloseIcon?: boolean;
    // 视图组件需要,勿删
    onDelete?: () => void;
  };

const OMIT_KEYS = [
  '_colProps',
  '_formItemProps',
  '_fieldProps',
  'query',
  'columns',
  'form',
  'ellipsis',
  'editable',
  'copyable',
  'actions',
];

/**
 * 筛选项在筛选标签中的展示效果
 * @param props
 * @returns
 */
function TagsField(props: TagsFieldProps) {
  const { query, dataIndex } = props;

  const value = get(query, dataIndex ?? []);

  if (isNil(value)) return null;

  return <CommonTagsField {...props} />;
}

/**
 * 普通筛选项在筛选标签中的展示效果
 * @param props
 * @returns
 */
function CommonTagsField(props: TagsFieldProps) {
  const {
    title,
    query,
    dataIndex,
    form,
    params,
    fieldProps,
    columns,
    hideCloseIcon,
    splitFilterTags,
    onDelete,
  } = props;

  const neoFieldProps = isFunction(fieldProps) ? fieldProps(form) : fieldProps;

  const { currentLocale } = useLocale('NeoForm');

  /** 当前字段值 */
  const value = get(query, dataIndex ?? []);

  // 分割标签
  if (splitFilterTags) {
    const list = value?.split(/[,，]/).filter((item: string) => !isNil(item) && item !== '');

    const handleClearItem = (index: number) => {
      list.splice(index, 1);
      const listValue = list.join(',');
      form.setFieldValue(dataIndex, listValue);
      form.submit();
    };

    return list?.map((item: any, index: number) => (
      <Col key={index}>
        <div className="neo-tags-form-item">
          <span className="neo-tags-form-item-label">{title}</span>
          <div className="neo-tags-form-item-value">
            <NeoField
              {...omit(props, OMIT_KEYS)}
              value={item}
              // @ts-ignore
              params={isFunction(params) ? params(form) : params}
              fieldProps={neoFieldProps}
              _disableStatus={true}
            />
          </div>
          {hideCloseIcon ? (
            <Tooltip title={currentLocale.requireNoDel}>
              <CloseOutlined disabled className="neo-tags-form-item-icon disabled" />
            </Tooltip>
          ) : (
            <CloseOutlined
              onClick={() => {
                handleClearItem(index);
                onDelete?.();
              }}
              className="neo-tags-form-item-icon"
            />
          )}
        </div>
      </Col>
    ));
  }

  return (
    <div className="neo-tags-form-item">
      <span className="neo-tags-form-item-label">{title}</span>
      <div className="neo-tags-form-item-value">
        <NeoField
          {...omit(props, OMIT_KEYS)}
          value={value}
          // @ts-ignore
          params={isFunction(params) ? params(form) : params}
          fieldProps={neoFieldProps}
          _disableStatus={true}
        />
      </div>
      {hideCloseIcon ? null : (
        <CloseOutlined
          onClick={() => {
            clearValues(dataIndex, columns, form);
            onDelete?.();
          }}
          className="neo-tags-form-item-icon"
        />
      )}
    </div>
  );
}

export default TagsField;

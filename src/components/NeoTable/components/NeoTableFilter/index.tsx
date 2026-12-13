import { Col, Row } from 'antd';
import { isUndefined } from 'lodash-es';
import { DEFAULT_SEARCH_CONFIG, TABLE_SPACE } from '../../constants';

import type { NeoTableSearchType } from '../../types';
import { resolveRender } from '../../utils/render';
import NeoTableAggrForm from './forms/NeoTableAggrForm';
import NeoTableFilterForm from './forms/NeoTableFilterForm';
import NeoTableQueryFilterForm from './forms/NeoTableQueryFilterForm';
import NeoTableQueryFilterTagsForm from './forms/NeoTableQueryFilterForm/NeoTableQueryFilterTagsForm';
import NeoTableQueryForm from './forms/NeoTableQueryForm';
import NeoTableSearchForm from './forms/NeoTableSearchForm';
import NeoTableTools from './NeoTableTools';
import QueryFilterLayout from './QueryFilterLayout';
import type { NeoTableFilterProps } from './types';
import { useLocale } from 'antd-neo/locale';

/**
 * 表格筛选区域
 * @param props
 */
function NeoTableFilter<P, R, D>(props: NeoTableFilterProps<P, R, D>) {
  const { tableProps = {}, formExtraProps = {}, ...restProps } = props;
  const { globalLocale } = useLocale();
  const {
    search = {},
    columns = [],
    dataSource = [],
    barRender,
    menuRender,
    creatorRender,
    filterbarRender,
    toolbarRender,
  } = tableProps;
  if (search === false) return null;

  // 筛选表单配置
  const searchConfig: NeoTableSearchType<P, R, D> = {
    ...DEFAULT_SEARCH_CONFIG,
    searchText: globalLocale.query,
    resetText: globalLocale.reset,
    submitText: globalLocale.submit,
    clearText: globalLocale.clear,
    ...search,
  };

  // 合并表单属性
  const formProps = { ...restProps, columns, extraProps: { ...formExtraProps, searchConfig } };

  const renderProps = {
    dataSource,
    loading: formExtraProps.submitLoading ?? false,
    values: formExtraProps.query ?? {},
  };

  const creatorRenderResult = resolveRender(creatorRender, renderProps);
  const menuRenderResult = resolveRender(menuRender, renderProps);
  const toolRenderResult = resolveRender(toolbarRender, renderProps);

  // 菜单
  const MenuNode = menuRenderResult && (
    <div style={{ paddingBottom: TABLE_SPACE }}>{menuRenderResult}</div>
  );
  // 工具按钮
  const ToolsNode = <NeoTableTools {...tableProps} toolbarRender={toolRenderResult} />;

  /** 基础通用的布局属性 */
  const baseLayoutProps = {
    barRender,
    filterRender: filterbarRender,
    creatorRender: creatorRenderResult,
    menuRender: menuRenderResult,
    toolRender: ToolsNode,
  };

  if (searchConfig.filterType === 'query') {
    return (
      <QueryFilterLayout {...baseLayoutProps} formRender={<NeoTableQueryForm {...formProps} />} />
    );
  }

  if (searchConfig.filterType === 'filter') {
    return (
      <QueryFilterLayout {...baseLayoutProps} formRender={<NeoTableFilterForm {...formProps} />} />
    );
  }

  if (searchConfig.filterType === 'query-filter') {
    return (
      <QueryFilterLayout
        {...baseLayoutProps}
        menuPosition="filter"
        rowReverse
        formRender={<NeoTableQueryFilterForm {...formProps} defaultMergeInput={false} />}
        tagsRender={search.hideFilterTags ? null : <NeoTableQueryFilterTagsForm {...formProps} />}
      />
    );
  }

  // if (searchConfig.filterType === 'light-query-filter') {
  //   return (
  //     <NeoTableFilterLayout
  //       {...baseLayoutProps}
  //       menuPosition="filter"
  //       rowReverse
  //       formRender={<NeoTableQueryFilterForm {...formProps} defaultMergeInput={false} />}
  //       tagsRender={search.hideFilterTags ? null : <NeoTableQueryFilterTagsForm {...formProps} />}
  //     />
  //   );
  // }

  if (searchConfig.filterType === 'aggr') {
    return (
      <div className="neo-table-filter">
        {MenuNode}
        {isUndefined(barRender) ? (
          <NeoTableAggrForm
            {...formProps}
            extraProps={{
              ...formProps.extraProps,
              creatorRender: creatorRenderResult,
              toolRender: ToolsNode,
            }}
          />
        ) : (
          barRender
        )}
      </div>
    );
  }

  if (searchConfig.filterType === 'search') {
    return (
      <div className="neo-table-filter">
        {MenuNode}
        {isUndefined(filterbarRender) ? <NeoTableSearchForm {...formProps} /> : filterbarRender}
        {isUndefined(barRender) ? (
          // 没有创建按钮就隐藏工具栏
          isUndefined(creatorRenderResult) ? null : (
            <Row
              justify="space-between"
              align="top"
              wrap={false}
              style={{
                paddingBottom: TABLE_SPACE,
              }}
            >
              <Col>{creatorRenderResult}</Col>
              <Col>{ToolsNode}</Col>
            </Row>
          )
        ) : (
          barRender
        )}
      </div>
    );
  }

  /**
   * @deprecated 废弃的类型，light-query-filter 代替，不过为了兼容继续保留
   */
  if (searchConfig.filterType === 'light-query') {
    return (
      <div className="neo-table-filter">
        {isUndefined(barRender) ? (
          <Row
            justify="space-between"
            align="top"
            wrap={false}
            gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}
            style={{ paddingBottom: TABLE_SPACE }}
          >
            <Col>
              <Row wrap={false} gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}>
                <Col>{creatorRenderResult}</Col>
                <Col>
                  {isUndefined(filterbarRender) ? (
                    <NeoTableQueryForm {...formProps} defaultMergeInput={false} />
                  ) : (
                    filterbarRender
                  )}
                </Col>
              </Row>
            </Col>
            <Col>{menuRenderResult}</Col>
          </Row>
        ) : (
          barRender
        )}
      </div>
    );
  }

  /**
   * @deprecated 废弃的类型，light-query-filter 代替，不过为了兼容继续保留
   */
  if (searchConfig.filterType === 'light-query-right') {
    if (!isUndefined(barRender)) return <>{barRender}</>;

    if (isUndefined(menuRender)) {
      return (
        <div className="neo-table-filter">
          <Row
            justify="space-between"
            align="top"
            wrap={false}
            gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}
            style={{ paddingBottom: TABLE_SPACE }}
          >
            <Col>
              {isUndefined(filterbarRender) ? (
                <NeoTableQueryForm {...formProps} defaultMergeInput={false} />
              ) : (
                filterbarRender
              )}
            </Col>
            <Col>{creatorRenderResult}</Col>
          </Row>
        </div>
      );
    }

    return (
      <div className="neo-table-filter">
        <Row
          justify="space-between"
          align="top"
          wrap={false}
          gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}
          style={{ paddingBottom: TABLE_SPACE }}
        >
          <Col>{menuRenderResult}</Col>
          <Col>
            <Row wrap={false} gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}>
              <Col>
                {isUndefined(filterbarRender) ? (
                  <NeoTableQueryForm {...formProps} defaultMergeInput={false} />
                ) : (
                  filterbarRender
                )}
              </Col>
              <Col>{creatorRenderResult}</Col>
            </Row>
          </Col>
        </Row>
      </div>
    );
  }
  return null;
}

export default NeoTableFilter;

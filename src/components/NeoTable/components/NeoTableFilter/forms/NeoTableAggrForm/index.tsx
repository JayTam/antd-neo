import type { NeoFormColumns } from 'antd-neo';
import NeoAdvanceForm from 'antd-neo/components/NeoForm/forms/NeoAdvanceForm';
import NeoAggrForm from 'antd-neo/components/NeoForm/forms/NeoAggrForm';
import NeoTagsForm from 'antd-neo/components/NeoForm/forms/NeoTagsForm';
import NeoQueryForm from 'antd-neo/components/NeoForm/forms/NeoQueryForm';
import { needSubmitForm } from 'antd-neo/components/NeoTable/utils';
import { Button, Col, Form, Row, Tooltip } from 'antd';
import classNames from 'classnames';
import { useState } from 'react';
import { EditingActionController } from '../../../NeoTableEditable';
import { resolveFilterColumns } from '../../utils';
import './index.less';
import type { NeoTableAggrFormProps } from './types';
import { TABLE_SPACE } from 'antd-neo/components/NeoTable/constants';
import { useLocale } from 'antd-neo/locale';

function NeoTableAggrForm<P, R, D>(props: NeoTableAggrFormProps<P, R, D>) {
  const { form: formInstance, columns = [], extraProps = {}, initialValues, ...formProps } = props;
  const { searchConfig, mountInitialValues, creatorRender, toolRender, query } = extraProps;
  const [openAdvanceForm, setOpenAdvanceForm] = useState(false);
  const [form] = Form.useForm(formInstance);
  const { currentLocale } = useLocale('NeoTable');
  const { searchColumns, searchFormColumns, onlyFilterFormColumns, hiddenFormColumns } =
    resolveFilterColumns(columns, {
      ignoreMergeInputIncludeQuerySort: true,
    });

  /** 聚合筛选器 */
  const aggrColumns = searchColumns
    // 设置 showInQuery 才可显示
    .filter(({ showInQuery }) => showInQuery)
    // mergeInputIncludeQuery=false 不在聚合筛选器中显示
    .filter(({ mergeInputIncludeQuery = true }) => mergeInputIncludeQuery)
    .filter((column) => {
      if (!column.search && column.filters) {
        return false;
      }
      return true;
    }) as NeoFormColumns;

  /** 高级筛选器 */
  const advanceColumns = searchColumns as NeoFormColumns;

  /** 展示在query区域的筛选器 */
  const queryColumns = searchColumns
    // 设置 showInQuery 才可显示
    .filter(({ showInQuery }) => showInQuery)
    .filter(({ mergeInputIncludeQuery }) => mergeInputIncludeQuery === false) as NeoFormColumns;

  const handleValuesChange = (changedValues: any, values: any) => {
    if (needSubmitForm(queryColumns, changedValues, values)) {
      // 解决 formItemProps.rules 异常
      setTimeout(() => form.submit(), 0);
    }
  };

  return (
    <>
      <Row
        gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}
        style={{
          paddingBottom: TABLE_SPACE,
        }}
      >
        {creatorRender && <Col>{creatorRender}</Col>}
        <Col flex={1}>
          <Row justify="space-between">
            <Col>
              <Row gutter={[TABLE_SPACE / 2, TABLE_SPACE / 2]}>
                <Col>
                  <EditingActionController>
                    <NeoAggrForm
                      {...formProps}
                      form={form}
                      columns={aggrColumns}
                      searchConfig={searchConfig}
                      // 关闭表单缓存，使用table的缓存
                      disabledFieldCache
                    />
                  </EditingActionController>
                </Col>
                <Col>
                  <EditingActionController>
                    <NeoQueryForm
                      {...formProps}
                      form={form}
                      columns={queryColumns}
                      hiddenColumns={hiddenFormColumns}
                      searchConfig={searchConfig}
                      // 关闭表单缓存，使用table的缓存
                      disabledFieldCache
                    />
                  </EditingActionController>
                </Col>
              </Row>
            </Col>
            <Col>
              <EditingActionController>
                <Tooltip
                  title={openAdvanceForm ? currentLocale.foldFilter : currentLocale.expandFilter}
                >
                  <Button
                    type="link"
                    style={{ padding: 0 }}
                    onClick={() => setOpenAdvanceForm((prev) => !prev)}
                  >
                    {currentLocale.advancedFilter}
                  </Button>
                </Tooltip>
              </EditingActionController>
            </Col>
          </Row>
        </Col>
        {toolRender && <Col>{toolRender}</Col>}
      </Row>
      {/* 高级筛选必须放在最后，因为 onValuesChange 只有最后一个 Form 组件会触发，所以通过样式 column-reverse 反转一下 */}
      <Row style={{ flexDirection: 'column-reverse' }}>
        {/* 筛选标签，hideFilterTags 可控制显隐 */}
        {extraProps?.searchConfig?.hideFilterTags ? null : (
          <NeoTagsForm
            form={form}
            query={query}
            columns={[...searchFormColumns, ...onlyFilterFormColumns]}
            searchConfig={searchConfig}
            // 关闭表单缓存，使用table的缓存
            disabledFieldCache
            onClear={formProps.onClear}
          />
        )}
        <div
          className={classNames('neo-advance-form-container', openAdvanceForm ? 'open' : undefined)}
        >
          <EditingActionController fullWidth>
            <NeoAdvanceForm
              {...formProps}
              form={form}
              columns={advanceColumns}
              successNotify={false}
              searchConfig={searchConfig}
              initialValues={initialValues}
              mountInitialValues={mountInitialValues}
              onCollapsed={() => setOpenAdvanceForm(false)}
              onValuesChange={handleValuesChange}
              // 关闭表单缓存，使用table的缓存
              disabledFieldCache
            />
          </EditingActionController>
        </div>
      </Row>
    </>
  );
}

export default NeoTableAggrForm;

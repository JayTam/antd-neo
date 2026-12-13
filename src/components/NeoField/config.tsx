/** antd 原生组件 */
import { Button, Col, Form, Row, Space } from 'antd';

/** 组件库项目内置组件 */

import {
  NeoAutoComplete,
  NeoCascader,
  NeoCheckbox,
  NeoCollapse,
  NeoDate,
  NeoDateRange,
  NeoDigit,
  NeoEmptyField,
  NeoFormList,
  NeoFormTable,
  NeoFormTabs,
  NeoGroup,
  NeoInputNumber,
  NeoInputSearch,
  NeoIp,
  NeoPaginationSelect,
  NeoPassword,
  NeoRadio,
  NeoRulesConfig,
  NeoSelect,
  NeoSwitch,
  NeoText,
  NeoTextArea,
  NeoTime,
  NeoTimeRange,
  NeoTreeSelect,
  NeoUpload,
} from '../../fields';

/** 组件懒加载组件，由于组件体积过大 */
import type NeoCodeEditorLazy from '../../fields/NeoCodeEditor';
import type NeoDiffEditorLazy from '../../fields/NeoDiffEditor';
import type NeoRichTextLazy from '../../fields/NeoRichText';

/** 组件库内置类型，不要暴露给用户 */
export type InnerComponentMap = {
  space: typeof Space;
  col: typeof Col;
  row: typeof Row;
  button: typeof Button;
  formItem: typeof Form.Item;
  form: typeof Form;
};

/** 懒加载类型 */
export type LazyComponentMap = {
  codeEditor: typeof NeoCodeEditorLazy;
  diffEditor: typeof NeoDiffEditorLazy;
  richText: typeof NeoRichTextLazy;
};

/** 输入类型 */
type InputComponentMap = {
  password: typeof NeoPassword;
  textArea: typeof NeoTextArea;
  text: typeof NeoText;
  digit: typeof NeoDigit;
  number: typeof NeoInputNumber;
  search: typeof NeoInputSearch;
  ip: typeof NeoIp;
};

/** 选择类型 */
export type SelectComponentMap = {
  select: typeof NeoSelect;
  paginationSelect: typeof NeoPaginationSelect;
  treeSelect: typeof NeoTreeSelect;
  checkbox: typeof NeoCheckbox;
  cascader: typeof NeoCascader;
  switch: typeof NeoSwitch;
  radio: typeof NeoRadio;
  upload: typeof NeoUpload;
  autoComplete: typeof NeoAutoComplete;
};

/** 时间类型 */
type TimeComponentMap = {
  date: typeof NeoDate;
  dateRange: typeof NeoDateRange;
  time: typeof NeoTime;
  // dateTime 兼容 time
  dateTime: typeof NeoTime;
  timeRange: typeof NeoTimeRange;
};

/** 列表类型 */
export type ListComponentMap = {
  formList: typeof NeoFormList;
  formTable: typeof NeoFormTable;
  formTabs: typeof NeoFormTabs;
  rulesConfig: typeof NeoRulesConfig;
};

/** 分组类型 */
type GroupComponentMap = {
  group: typeof NeoGroup;
  collapse: typeof NeoCollapse;
};

/** 展示类型（avatar/image/progress/rate 已移除） */
type ShowComponentMap = {
  empty: typeof NeoEmptyField;
};

/** 所有字段组件的类型对象 */
export type ComponentsMap = InnerComponentMap &
  InputComponentMap &
  SelectComponentMap &
  TimeComponentMap &
  ListComponentMap &
  GroupComponentMap &
  ShowComponentMap;

const components: ComponentsMap = {
  empty: NeoEmptyField,
  space: Space,
  col: Col,
  row: Row,
  button: Button,
  search: NeoInputSearch,
  password: NeoPassword,
  textArea: NeoTextArea,
  text: NeoText,
  digit: NeoDigit,
  select: NeoSelect,
  paginationSelect: NeoPaginationSelect,
  treeSelect: NeoTreeSelect,
  checkbox: NeoCheckbox,
  radio: NeoRadio,
  switch: NeoSwitch,
  cascader: NeoCascader,
  formItem: Form.Item,
  form: Form,
  group: NeoGroup,
  collapse: NeoCollapse,
  formList: NeoFormList,
  formTabs: NeoFormTabs,
  formTable: NeoFormTable,
  date: NeoDate,
  dateTime: NeoTime,
  dateRange: NeoDateRange,
  time: NeoTime,
  timeRange: NeoTimeRange,
  upload: NeoUpload,
  autoComplete: NeoAutoComplete,
  number: NeoInputNumber,
  ip: NeoIp,
  rulesConfig: NeoRulesConfig,
};

export default components;

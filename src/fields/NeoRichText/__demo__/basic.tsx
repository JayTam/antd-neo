/**
 * title: 基本使用
 * description:
 */
import { NeoField, NeoRichText, setField } from 'antd-neo';

setField('richText', NeoRichText);

export default () => {
  return (
    <>
      <NeoField valueType="richText" />
    </>
  );
};

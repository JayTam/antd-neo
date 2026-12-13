/**
 * title: 基本使用
 * description:
 */
import { NeoField } from 'antd-neo';
import { useState } from 'react';

export default () => {
  const [value, setValue] = useState();
  return (
    <>
      <NeoField
        valueType="text"
        fieldProps={{
          value,
          onChange: (event: any) => setValue(event.target.value),
        }}
      />
    </>
  );
};

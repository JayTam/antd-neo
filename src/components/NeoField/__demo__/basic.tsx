/**
 * title: 基本使用
 * description:
 */
import { NeoField } from 'antd-neo';
import { useState } from 'react';

export default () => {
  const [state, setState] = useState<string>();

  return (
    <NeoField
      valueType="text"
      fieldProps={{
        value: state,
        onChange: (event) => {
          setState(event.target.value);
        },
        style: { width: 300 },
      }}
    />
  );
};

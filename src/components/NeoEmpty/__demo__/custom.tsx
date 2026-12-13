/**
 * title: 自定义
 * description:
 */

import { NeoEmpty, NeoIconFont } from 'antd-neo';
import { Empty } from 'antd';

export default () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <NeoEmpty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      <NeoEmpty
        image={
          <NeoIconFont
            type="icon-order-list"
            compatibleType="icon-ram-permission"
            style={{ fontSize: 50 }}
          />
        }
      />
      <NeoEmpty
        imageStyle={{ width: 50, height: 50 }}
        image="https://example.com/static/empty.png"
      />
    </div>
  );
};

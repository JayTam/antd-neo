/**
 * title: 基本使用
 * description: 未通过 iconScriptUrl 注册的图标，会走 compatibleType 或 currentRender
 */
import { NeoIconFont } from 'antd-neo';

const Page = () => {
  return (
    <div>
      <div>
        未注册图标时使用 compatibleType：
        <NeoIconFont type="icon-missing" compatibleType="icon-fallback" />
      </div>
      <div>
        未注册图标时使用 currentRender：
        <NeoIconFont type="icon-missing" currentRender={<span>xx文本xx</span>} />
      </div>
    </div>
  );
};

export default Page;

/**
 * title: iconfont
 * description: 自定义引入iconfont资源文件
 */
import { NeoConfigProvider } from 'antd-neo';
// @ts-ignore
import * as iconfont from '../../../assets/iconfontDevops.js';

const App = () => {
  return (
    <NeoConfigProvider iconScriptUrl={[iconfont]}>
      <></>
    </NeoConfigProvider>
  );
};

export default App;

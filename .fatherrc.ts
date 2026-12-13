import { defineConfig } from 'father';
import path from 'path';

export default defineConfig({
  esm: {
    output: 'es',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  cjs: {
    output: 'lib',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  alias: {
    'antd-neo/hooks': path.join(__dirname, 'src/hooks'),
    'antd-neo/locale': path.join(__dirname, 'src/locale'),
    'antd-neo/utils': path.join(__dirname, 'src/utils'),
  },
  // bundless 模式下 import 留给宿主解析；antd/icons 已为 peerDependencies，勿再打进 dependencies
  // more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
});
